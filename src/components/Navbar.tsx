import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/mayor-logo-themed.png.asset.json";

const links = [
  { label: "Tjänster", href: "#tjanster" },
  { label: "Process", href: "#process" },
  { label: "Resultat", href: "#resultat" },
  { label: "Om oss", href: "#om-oss" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-card border-b border-border/60 py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight">
          <img src={logo.url} alt="Mayor Creative" className="h-11 w-11 rounded-full object-cover" />
          Mayor Creative
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button variant="hero" asChild>
          <a href="#kontakt">Boka konsultation</a>
        </Button>
      </div>
    </header>
  );
}
