import Link from "next/link";
import { Terminal } from "@/lib/client";
import Focus from "@/lib/focus";
import { experience } from "@/lib/data";
import { files } from "@/lib/files";
import { Files } from "@/lib/ui";
import Work from "./work/page";

export default function Home() {
  const photo = files("prof").find((f) => !f.pdf);
  const oric = files("oric");
  return (
    <>
      <section className="hero">
        <div className="flex-1">
          <span className="chip"><span className="dot" />Open to scholarships and developer roles</span>
          <h1>App developer with a passion for <span className="grad">cyber security and cloud.</span></h1>
          <p className="muted max-w-xl text-lg">I build apps with Flutter, Firebase and Supabase, and I have worked on IoT projects. My interest is cyber security and cloud security, and I am learning AWS.</p>
          <Link className="btn" href="/work">View my work</Link>
          <a className="btn ghost" href="/cv.pdf" download>Download CV</a>
        </div>
        {photo && <img src={photo.src} alt="Moneeb Toor" className="portrait" />}
      </section>
      <Terminal />
      <div className="marquee">{["Flutter", "Firebase", "Dart", "Cyber Security", "AWS", "Docker", "IoT", "MQTT", "Supabase", "Networking"].map((x) => <span key={x} className="chip">{x}</span>)}</div>
      <div className="grid">{[["19th of 97", "Batch rank at Air University"], ["5", "Featured projects"], ["2", "Developer roles"], ["ShapeOS", "Presented at ORIC Open House"]].map(([a, b]) => <div key={b} className="card lift"><p className="stat">{a}</p><span className="muted">{b}</span></div>)}</div>
      <Focus />
      <section className="card mt-16">
        <span className="tag">&gt; interests</span>
        <h2 style={{ marginTop: ".5rem" }}>What drives my work</h2>
        <p className="muted">I like to understand how systems work, how they break and how to protect them. Below are projects across mobile apps, IoT and security.</p>
        <p className="mt-3">{["Ethical hacking", "Web security", "Cloud security", "Network security", "Flutter apps", "Smart IoT"].map((x) => <span key={x} className="tag">{x}</span>)}</p>
      </section>
      <Work />
      <h2>Experience</h2>
      <div className="timeline">{experience.map(([a, b, c]) => <div key={a} className="card lift"><span className="tag">{b}</span><h3>{a}</h3><p className="muted">{c}</p></div>)}</div>
      {oric.length > 0 && (<><h2>Recognition: ORIC Open House 2026</h2><Files list={oric} /></>)}
      <section className="card done mt-16 text-center">
        <h2 style={{ marginTop: 0 }}>Let us work together</h2>
        <p className="muted">For master’s admissions, scholarships, app development or security projects.</p>
        <Link className="btn" href="/contact">Contact me</Link>
      </section>
    </>
  );
}
