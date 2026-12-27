"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Theme() {
  return (
    <button className="chip" aria-label="Switch light or dark theme" title="Light / dark" onClick={() => document.documentElement.classList.toggle("light")}>
      <span className="sun">☀</span><span className="moon">☾</span>
    </button>
  );
}

type Card = { slug: string; name: string; cat: string; text: string; tech: string[]; cover?: string };
export function Work({ items }: { items: Card[] }) {
  const [cat, setCat] = useState("All");
  return (
    <>
      <div className="my-6 flex flex-wrap gap-3">
        {["All", "IoT", "Security", "Mobile"].map((c) => <button key={c} onClick={() => setCat(c)} className={c === cat ? "chip on" : "chip"}>{c}</button>)}
      </div>
      <div className="grid wide">
        {items.filter((p) => cat === "All" || p.cat === cat).map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className="card lift">
            <div className="flex h-72 items-center justify-center">{p.cover ? <img src={p.cover} alt={p.name} className="max-h-full" /> : <span className="muted">Add screenshots</span>}</div>
            <h3>{p.name}</h3><p className="muted">{p.text}</p>
            <p className="mt-3">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export function Pipeline({ title, note, steps }: { title: string; note: string; steps: string[][] }) {
  const [n, setN] = useState(0);
  const [busy, setBusy] = useState(false);
  const run = () => {
    setBusy(true); setN(0);
    steps.forEach((_, i) => setTimeout(() => { setN(i + 1); if (i === steps.length - 1) setBusy(false); }, 700 * (i + 1)));
  };
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="muted">{note}</p>
      <button className="btn" onClick={run} disabled={busy}>{busy ? "Running…" : "Run simulation"}</button>
      <div className="grid">{steps.map(([a, b], i) => <div key={a} className={i < n ? "card done" : "card"}><span className="tag">Step {i + 1}</span><h3>{a}</h3><p className="muted">{b}</p></div>)}</div>
    </div>
  );
}

export function SmartRoom() {
  const [motion, setMotion] = useState(true);
  return (
    <div className="card">
      <h3>PIR auto cutoff simulation</h3>
      <p className="muted">An illustration of the ShapeOS idea, not live hardware.</p>
      <button className="btn" onClick={() => setMotion(!motion)}>{motion ? "Leave the room" : "Enter the room"}</button>
      <div className="grid">{["Lights", "Fan", "Socket"].map((d) => <div key={d} className={motion ? "card done" : "card"}><h3>{d}</h3>{motion ? "On" : "Off"}</div>)}</div>
    </div>
  );
}

export function Contact() {
  const [f, setF] = useState({ name: "", purpose: "Admissions", message: "" });
  const href = `mailto:chaudarymoneeb571@gmail.com?subject=${encodeURIComponent(f.purpose + " - " + f.name)}&body=${encodeURIComponent(f.message)}`;
  return (
    <div className="card grid-cols-1">
      <label>Name<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
      <label>Purpose<select value={f.purpose} onChange={(e) => setF({ ...f, purpose: e.target.value })}>{["Admissions", "Scholarship", "Job", "Security project"].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label>Message<textarea rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
      <a className="btn" href={href}>Open in email</a>
    </div>
  );
}

export function Terminal() {
  const lines = [["whoami", "Moneeb Toor, app developer"], ["cat interests.txt", "cyber security, cloud security, IoT"], ["cat learning.txt", "AWS"], ["ls stack/", "flutter  firebase  supabase  docker"], ["./mission.sh", "build it, then secure it"]];
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((x) => Math.min(x + 1, lines.length)), 600);
    return () => clearInterval(t);
  }, [lines.length]);
  return (
    <div className="term">
      <div className="bar"><i /><i /><i /><span>moneeb@portfolio: ~</span></div>
      {lines.slice(0, n).map(([c, o]) => <div key={c}><p><b>$</b> {c}</p><p className="muted">{o}</p></div>)}
      <span className="cursor">█</span>
    </div>
  );
}
