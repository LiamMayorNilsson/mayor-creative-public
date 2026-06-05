import { Gauge, Zap, MessagesSquare, Settings2 } from "lucide-react";

const reasons = [
  { icon: Gauge, title: "Resultatfokuserade", text: "Vi mäter allt och optimerar för fler kunder, inte fler klick." },
  { icon: Zap, title: "Snabb leverans", text: "Effektiva processer som tar dig live snabbare utan kvalitetstapp." },
  { icon: MessagesSquare, title: "Transparent kommunikation", text: "Tydlig rapportering och full insyn i varje steg." },
  { icon: Settings2, title: "Skräddarsydda lösningar", text: "Strategier byggda kring just ditt företags mål." },
];

export function WhyUs() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Varför Mayor Creative</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            En partner som tar ditt företag på allvar
          </h2>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="reveal rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <r.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-5 text-lg font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
