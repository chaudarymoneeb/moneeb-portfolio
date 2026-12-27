import { notFound } from "next/navigation";
import { projects, WEBSITE_LINK } from "@/lib/data";
import { files } from "@/lib/files";
import { Head, Files } from "@/lib/ui";
export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const shots = files(slug);
  return (
    <>
      <Head title={p.name} text={`${p.tag}. ${p.text}`} />
      <p className="mt-4">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</p>
      {slug === "cyber-website" && WEBSITE_LINK && <a className="btn" href={WEBSITE_LINK}>Live demo</a>}
      <h2>Features</h2><div className="grid">{p.points.map((x) => <div key={x} className="card">{x}</div>)}</div>
      <h2>Screens</h2><Files list={shots.slice(0, 8)} />
      {shots.length > 8 && <details><summary className="chip cursor-pointer">View all {shots.length}</summary><Files list={shots.slice(8)} /></details>}
    </>
  );
}
