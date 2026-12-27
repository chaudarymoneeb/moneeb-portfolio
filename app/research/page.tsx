import { Head, Files } from "@/lib/ui";
import { files } from "@/lib/files";
export default function Research() {
  return (
    <>
      <Head title="Security, IoT and future study" text="My academic work and the direction I want to take in a master’s degree." />
      <div className="card done mt-8"><span className="tag">Final year project 2025–2026</span><h3>ShapeOS: Smart Home Automation and Energy Optimization</h3><p className="muted">An IoT system controlled from a Flutter app, using MQTT through a cloud broker, with AI features aimed at reducing unnecessary energy use.</p></div>
      <h2>Master’s direction</h2><p className="muted">I want to study Computer Science or Cybersecurity and work in AI, cyber security and cloud security. I am currently learning AWS. After that I plan to return to Pakistan, grow CyberPak, and teach these skills to students in Azad Kashmir.</p>
      <h2>Presentation at ORIC</h2><p className="muted">Presented ShapeOS at the AU Final Year Project Open House 2026.</p><Files list={files("oric")} />
    </>
  );
}
