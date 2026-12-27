import { experience, skills } from "@/lib/data";
export default function CV() {
  return (
    <>
      <h1>Moneeb Toor</h1><a className="btn" href="/cv.pdf" download>Download CV (PDF)</a>
      <h2>Education</h2>
      {[["BS Information Technology, Air University", "2022–2026. CGPA 2.85/4.0, 19th of 97. EQF level 6."], ["Intermediate (FSc), Concept College", "2019–2021"], ["Matriculation (Science), Army Public School", "2017–2018"]].map(([a, b]) => <div key={a} className="card mb-4"><h3>{a}</h3><p className="muted">{b}</p></div>)}
      <h2>Experience</h2>{experience.map(([a, b, c]) => <div key={a} className="card mb-4"><h3>{a}</h3><p>{b}</p><p className="muted">{c}</p></div>)}
      <h2>Skills</h2>{skills.map(([a, l]) => <p key={a}><strong>{a}:</strong> {l.join(", ")}</p>)}
      <h2>Certifications and training</h2><p>Google IT Support Professional Certificate, Mastering AI Agents, Flutter and Firebase bootcamps (Udemy), AWS S3 Basics, AI Indus Training Bootcamp (February 2026).</p>
      <h2>Languages</h2><p>Urdu (mother tongue) and English.</p>
    </>
  );
}
