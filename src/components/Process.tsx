const steps = [
  { n: "01", title: "Strategi & Analys", text: "Vi kartlägger mål, målgrupp och konkurrenter för en vinnande plan." },
  { n: "02", title: "Design & Produktion", text: "Vi designar och bygger en hemsida som konverterar besökare till kunder." },
  { n: "03", title: "Lansering & Marknadsföring", text: "Vi lanserar och driver trafik via SEO, Google Ads och sociala medier." },
  { n: "04", title: "Tillväxt & Optimering", text: "Vi mäter, optimerar och skalar för långsiktig tillväxt." },
];

export function Process() {
  return (
    <section id="process" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Vår process</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">Från idé till tillväxt</h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-0 top-7 hidden h-px w-full bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.n} className="reveal relative" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-primary/40 bg-card font-display text-lg font-bold text-primary shadow-[var(--shadow-glow)]">
                  {s.n}
                </div>
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
