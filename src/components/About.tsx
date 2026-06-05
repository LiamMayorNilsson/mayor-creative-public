import { Check } from "lucide-react";
import portrait from "@/assets/founder-portrait.jpg";

const highlights = [
  "3 års erfarenhet av digital marknadsföring",
  "Bakgrund från en av Nordens största byråer",
  "Prisvärda upplägg anpassade för mindre företag",
];

export function About() {
  return (
    <section id="om-oss" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div className="reveal relative">
          <div className="absolute inset-0 scale-95 rounded-3xl bg-primary/15 blur-3xl" />
          <img
            src={portrait}
            alt="Grundaren av Mayor Creative"
            width={885}
            height={1325}
            loading="lazy"
            className="relative max-h-[560px] w-full rounded-2xl object-cover shadow-[var(--shadow-card)]"
          />
        </div>
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Om Mayor Creative</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            Byråkvalitet – till ett pris företag faktiskt har råd med
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Efter att ha studerat och jobbat med digital marknadsföring i tre år – bland annat på en
            av Nordens största byråer – såg jag samma sak om och om igen: små och medelstora företag
            hade inte råd med riktigt bra marknadsföring.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Därför startade jag Mayor Creative. Samma strategier och kvalitet som de stora byråerna
            levererar, men i prisvärda upplägg som faktiskt ger fler kunder och ökad omsättning för
            ditt företag.
          </p>
          <ul className="mt-8 space-y-4">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-4 w-4" />
                </span>
                <span className="font-medium">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
