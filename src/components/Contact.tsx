import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const schema = z.object({
  name: z.string().trim().nonempty({ message: "Ange ditt namn" }).max(100),
  email: z.string().trim().email({ message: "Ange en giltig e-postadress" }).max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().nonempty({ message: "Skriv ett meddelande" }).max(1000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    const result = schema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Errors = {};
      result.error.issues.forEach((i) => {
        const key = i.path[0] as keyof Errors;
        if (!fieldErrors[key]) fieldErrors[key] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      toast.success("Tack! Vi hör av oss inom 24 timmar.");
    } catch {
      toast.error("Något gick fel. Försök igen eller mejla oss direkt.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="kontakt" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal relative overflow-hidden rounded-3xl border border-primary/30 bg-card px-6 py-16 md:px-12 md:py-20">
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/30 blur-[110px]" />
          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">Redo att växa ditt företag?</h2>
              <p className="mt-5 max-w-md text-lg text-muted-foreground">
                Låt oss skapa en digital strategi som ger fler kunder och ökad omsättning. Fyll i
                formuläret så bokar vi ett kostnadsfritt möte.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="glass-card rounded-2xl p-6 md:p-8">
              <div className="grid gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="name">Namn</Label>
                  <Input id="name" name="name" placeholder="Ditt namn" autoComplete="name" />
                  {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                </div>
                <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email">E-post</Label>
                    <Input id="email" name="email" type="email" placeholder="namn@företag.se" autoComplete="email" />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Telefon (valfritt)</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="07X-XXX XX XX" autoComplete="tel" />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Meddelande</Label>
                  <Textarea id="message" name="message" rows={4} placeholder="Berätta kort om ditt företag och vad du vill uppnå" />
                  {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
                </div>
                <Button type="submit" variant="hero" size="xl" disabled={loading} className="w-full">
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> Skickar...
                    </>
                  ) : (
                    <>
                      Boka kostnadsfritt möte <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
