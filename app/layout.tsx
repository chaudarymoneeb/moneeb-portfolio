import "./globals.css";
import Link from "next/link";
import { Theme } from "@/lib/client";
export const metadata = { title: "Moneeb Toor | Cyber Security, IoT and Apps", description: "Portfolio of Moneeb Toor" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body>
      <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg)]">
        <nav className="wrap flex flex-wrap items-center gap-5 !py-3">
          <Link href="/" className="mr-auto font-bold">Moneeb Toor</Link>
          {["work", "research", "tools", "demo", "about", "cv", "contact"].map((x) => <Link key={x} href={`/${x}`} className={x === "cv" ? "uppercase" : "capitalize"}>{x}</Link>)}
          <Theme />
        </nav>
      </header>
      <main className="wrap">{children}</main>
      <footer className="wrap muted mt-10 border-t border-[var(--line)] text-center">
        <p className="prompt">&gt; build. break. secure._</p>
        <p>© 2026 Moneeb Toor | App Developer and Cyber Security Enthusiast</p>
        <p>Made in Pakistan, with roots in Azad Kashmir.</p>
      </footer>
    </body></html>
  );
}
