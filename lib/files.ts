import fs from "fs";
import path from "path";
const PUB = path.join(process.cwd(), "public");
function find(name: string, dir = PUB): string | null {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = path.join(dir, e.name);
    if (e.name.toLowerCase().startsWith(name)) return full;
    const inner = find(name, full);
    if (inner) return inner;
  }
  return null;
}
export function files(name: string) {
  const dir = find(name);
  if (!dir) return [];
  const url = path.relative(PUB, dir).split(path.sep).map(encodeURIComponent).join("/");
  return fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp|pdf)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => ({ title: f.replace(/\.\w+$/, ""), src: `/${url}/${encodeURIComponent(f)}`, pdf: /pdf$/i.test(f) }));
}
