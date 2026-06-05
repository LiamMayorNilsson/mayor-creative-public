import { Instagram, Facebook, Linkedin } from "lucide-react";
import logo from "@/assets/mayor-logo-themed.png.asset.json";

const cols = [
  { title: "Tjänster", links: ["Webbdesign", "SEO", "Google Ads", "Social Media Ads"] },
  { title: "Företag", links: ["Om oss", "Process", "Kundresultat", "Kontakt"] },
  { title: "Övrigt", links: ["Integritetspolicy", "Villkor", "Cookies"] },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-3 font-display text-lg font-semibold">
              <img src={logo.url} alt="Mayor Creative" className="h-11 w-11 rounded-full object-cover" />
              Mayor Creative
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Vi hjälper företag att växa online genom hemsidor som konverterar och digital
              marknadsföring som levererar resultat.
            </p>
            <a
              href="mailto:liam@mayorcreative.com"
              className="mt-6 inline-block text-sm font-medium text-primary transition-colors hover:text-foreground"
            >
              liam@mayorcreative.com
            </a>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Sociala medier"
                  className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold">{c.title}</h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Mayor Creative. Alla rättigheter förbehållna.</p>
          <p>Byggd för tillväxt.</p>
        </div>
      </div>
    </footer>
  );
}
