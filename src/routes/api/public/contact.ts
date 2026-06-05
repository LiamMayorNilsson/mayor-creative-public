import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { enqueueTransactionalEmail } from "@/lib/email/enqueue.server";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(1000),
});

const RECIPIENTS = ["liam@mayorcreative.com", "liam.nilsson06@icloud.com"];

async function sendNotifications(
  data: z.infer<typeof schema>,
  submissionId: string,
) {
  const templateData = {
    name: data.name,
    email: data.email,
    phone: data.phone || "—",
    message: data.message,
  };

  await Promise.all(
    RECIPIENTS.map((recipient) =>
      enqueueTransactionalEmail({
        templateName: "contact-notification",
        recipientEmail: recipient,
        idempotencyKey: `contact-${submissionId}-${recipient}`,
        templateData,
      }),
    ),
  );
}

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid request" }, { status: 400 });
        }

        const parsed = schema.safeParse(body);
        if (!parsed.success) {
          return Response.json({ error: "Ogiltiga uppgifter" }, { status: 400 });
        }

        const { data: inserted, error } = await supabaseAdmin
          .from("contact_submissions")
          .insert({
            name: parsed.data.name,
            email: parsed.data.email,
            phone: parsed.data.phone || null,
            message: parsed.data.message,
          })
          .select("id")
          .single();

        if (error) {
          console.error("Failed to store contact submission:", error);
          return Response.json(
            { error: "Kunde inte skicka meddelandet" },
            { status: 500 },
          );
        }

        // Best-effort email notification — submission is already stored.
        await sendNotifications(parsed.data, inserted.id);

        return Response.json({ success: true });
      },
    },
  },
});
