import { Head } from "@/lib/ui";
import { Contact } from "@/lib/client";
export default function Page() {
  return (
    <>
      <Head title="Open a connection" text="Got an app to build or a system to secure? I am open to scholarships, developer roles and security projects." />
      <div className="grid wide"><div className="card"><p><a href="mailto:chaudarymoneeb571@gmail.com">chaudarymoneeb571@gmail.com</a></p><p><a href="tel:+923485183187">+92 348 5183187</a></p><p><a href="https://wa.me/923485183187">WhatsApp</a></p><p><a href="https://github.com/chaudarymoneeb">GitHub</a></p><p><a href="https://linkedin.com/in/moneeb-toor-">LinkedIn</a></p></div><Contact /></div>
    </>
  );
}
