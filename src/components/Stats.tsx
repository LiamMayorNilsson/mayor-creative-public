const stats = [
  { value: "+300%", label: "Ökad trafik" },
  { value: "+120%", label: "Fler leads" },
  { value: "5★", label: "Kundnöjdhet" },
  { value: "24/7", label: "Support" },
];

export function Stats() {
  return (
    <section id="resultat" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal relative overflow-hidden rounded-3xl border border-border bg-card p-10 md:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/20 blur-[100px]" />
          <div className="relative grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-gradient font-display text-5xl font-bold md:text-6xl">{s.value}</div>
                <p className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
