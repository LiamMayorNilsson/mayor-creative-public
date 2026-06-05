import { Code2, Search, MapPin, Target, Megaphone } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Webbdesign & Utveckling",
    points: ["Moderna hemsidor", "Snabba laddningstider", "Mobilanpassning", "Konverteringsoptimering"],
  },
  {
    icon: Search,
    title: "SEO",
    points: ["Lokal SEO", "Teknisk SEO", "Sökordsanalys", "Organisk tillväxt"],
  },
  {
    icon: MapPin,
    title: "Google Business Profile",
    points: ["Skapa & optimera profiler", "Få fler recensioner", "Synas lokalt"],
  },
  {
    icon: Target,
    title: "Google Ads",
    points: ["Kampanjhantering", "Leadgenerering", "ROI-fokus", "Kontinuerlig optimering"],
  },
  {
    icon: Megaphone,
    title: "Social Media Ads",
    points: ["Facebook Ads", "Instagram Ads", "Retargeting", "Skalbara kampanjer"],
  },
];

export function Services() {
  return (
    <section id="tjanster" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Våra tjänster</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            Allt du behöver för att växa online
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            En komplett digital partner – från strategi och design till annonsering som levererar
            resultat.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="reveal glass-card group rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
