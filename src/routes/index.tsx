import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";
import { Process } from "@/components/Process";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mayor Creative – Hemsidor & digital marknadsföring som ger fler kunder" },
      {
        name: "description",
        content:
          "Mayor Creative är en digital mediebyrå som bygger moderna hemsidor och driver tillväxt genom SEO, Google Ads och sociala medier. Boka en gratis konsultation.",
      },
      { property: "og:title", content: "Mayor Creative – Tillväxt online" },
      {
        property: "og:description",
        content:
          "Moderna hemsidor som konverterar och digital marknadsföring som levererar resultat.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Stats />
        <About />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
