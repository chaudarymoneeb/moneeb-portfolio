import { projects } from "@/lib/data";
import { files } from "@/lib/files";
import { Work as Grid } from "@/lib/client";
export default function Work() {
  return (<><h2>Projects I’ve built</h2><Grid items={projects.map((p) => ({ ...p, cover: files(p.slug).find((f) => !f.pdf)?.src }))} /></>);
}
