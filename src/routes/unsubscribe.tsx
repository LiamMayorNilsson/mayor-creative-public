import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/unsubscribe")({
  component: UnsubscribePage,
});

type State =
  | "loading"
  | "valid"
  | "already"
  | "invalid"
  | "submitting"
  | "success"
  | "error";

function UnsubscribePage() {
  const [state, setState] = useState<State>("loading");

  function getToken() {
    if (typeof window === "undefined") return null;
    return new URLSearchParams(window.location.search).get("token");
  }

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setState("invalid");
      return;
    }
    fetch(`/email/unsubscribe?token=${encodeURIComponent(token)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.valid) setState("valid");
        else if (data.reason === "already_unsubscribed") setState("already");
        else setState("invalid");
      })
      .catch(() => setState("error"));
  }, []);

  async function confirm() {
    const token = getToken();
    if (!token) return setState("invalid");
    setState("submitting");
    try {
      const res = await fetch("/email/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (data.success) setState("success");
      else if (data.reason === "already_unsubscribed") setState("already");
      else setState("error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="glass-card w-full max-w-md rounded-2xl p-8 text-center">
        <h1 className="text-2xl font-bold">Avprenumerera</h1>

        {state === "loading" && (
          <div className="mt-6 flex justify-center text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        )}

        {state === "valid" && (
          <>
            <p className="mt-4 text-muted-foreground">
              Vill du sluta ta emot dessa e-postmeddelanden?
            </p>
            <Button onClick={confirm} variant="hero" size="lg" className="mt-6 w-full">
              Bekräfta avprenumeration
            </Button>
          </>
        )}

        {state === "submitting" && (
          <div className="mt-6 flex justify-center text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        )}

        {state === "success" && (
          <p className="mt-4 text-muted-foreground">
            Du är nu avprenumererad. Du kommer inte längre att få dessa
            meddelanden.
          </p>
        )}

        {state === "already" && (
          <p className="mt-4 text-muted-foreground">
            Du är redan avprenumererad.
          </p>
        )}

        {state === "invalid" && (
          <p className="mt-4 text-muted-foreground">
            Den här länken är ogiltig eller har gått ut.
          </p>
        )}

        {state === "error" && (
          <p className="mt-4 text-destructive">
            Något gick fel. Försök igen senare.
          </p>
        )}
      </div>
    </div>
  );
}
