import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroMockup from "@/assets/hero-mockup.jpg";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.05fr_1fr]">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Digital mediebyrå · Tillväxt på riktigt
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
            Få fler kunder online med en hemsida som{" "}
            <span className="text-gradient">faktiskt säljer.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Mayor Creative bygger moderna hemsidor och driver tillväxt genom SEO, Google Ads och
            sociala medier.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button variant="hero" size="xl" asChild>
              <a href="#kontakt">
                Boka gratis konsultation <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#tjanster">Se våra tjänster</a>
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <span className="block font-display text-2xl font-bold text-foreground">+300%</span>
              Ökad trafik
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <span className="block font-display text-2xl font-bold text-foreground">5★</span>
              Kundnöjdhet
            </div>
          </div>
        </div>

        <div className="reveal relative">
          <div className="absolute inset-0 scale-90 rounded-3xl bg-primary/20 blur-3xl" />
          <img
            src={heroMockup}
            alt="Modern professionell hemsida visad på en bärbar dator"
            width={1280}
            height={896}
            className="relative animate-float rounded-2xl shadow-[var(--shadow-card)]"
          />
        </div>
      </div>
    </section>
  );
}
