import { experience } from "@/lib/data";
import { files } from "@/lib/files";
import { Head, Files } from "@/lib/ui";
export default function About() {
  return (
    <>
      <Head title="About me" text="I recently completed my BS in IT at Air University. I enjoy building practical products and learning through hands-on work." />
      <h2>Experience</h2>{experience.map(([a, b, c]) => <div key={a} className="card mb-4"><h3>{a}</h3><span className="tag">{b}</span><p className="muted">{c}</p></div>)}
      <h2>Beyond the screen</h2><p className="muted">Cricket for 12 years, including captaining a local team, and hiking, with two runner-up silver medals in university competitions.</p>
      <Files list={files("university")} />
      <h2>Certificates</h2><Files list={files("certificate")} />
    </>
  );
}
