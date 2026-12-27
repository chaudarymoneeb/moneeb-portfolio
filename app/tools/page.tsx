import { skills, systems } from "@/lib/data";
import { Head } from "@/lib/ui";
export default function Tools() {
  return (
    <>
      <Head title="Tools and engineering projects" text="From kernel modules to cloud deployment and network design." />
      <div className="grid wide">{skills.map(([a, list]) => <div key={a} className="card"><h3>{a}</h3><p className="mt-3">{list.map((x) => <span key={x} className="tag">{x}</span>)}</p></div>)}</div>
      <h2>Systems I have built</h2>
      <div className="grid wide">{systems.map(([a, b]) => <div key={a} className="card lift"><h3>{a}</h3><p className="muted">{b}</p></div>)}</div>
    </>
  );
}
