import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Step = "form" | "redirect";

type FormData = {
  callName: string;
  sessionType: "chat" | "voice" | "";
  timing: "now" | "schedule" | "";
  whatsBringing: string;
};

interface SayHiModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SayHiModal({ open, onClose }: SayHiModalProps) {
  const [step, setStep] = useState<Step>("form");
  const [form, setForm] = useState<FormData>({
    callName: "",
    sessionType: "",
    timing: "",
    whatsBringing: "",
  });

  const isFormValid = form.sessionType !== "" && form.timing !== "";

  function handleSubmit() {
    const parts: string[] = [];
    if (form.callName.trim()) parts.push(`name:${form.callName.trim().replace(/\s+/g, "_")}`);
    parts.push(`type:${form.sessionType}`);
    parts.push(`when:${form.timing}`);
    if (form.whatsBringing.trim()) {
      const encoded = encodeURIComponent(form.whatsBringing.trim()).slice(0, 50);
      parts.push(`note:${encoded}`);
    }
    const startParam = parts.join("_");
    const telegramUrl = `https://t.me/dengarme_bot?start=${startParam}`;
    window.open(telegramUrl, "_blank", "noopener,noreferrer");
    setStep("redirect");
  }

  function handleClose() {
    onClose();
    setTimeout(() => {
      setStep("form");
      setForm({ callName: "", sessionType: "", timing: "", whatsBringing: "" });
    }, 300);
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) handleClose(); }}>
      <DialogContent
        className="max-w-md w-full rounded-2xl border border-border/40 bg-background p-8 shadow-xl lowercase"
        aria-describedby={undefined}
        data-testid="modal-say-hi"
      >
        {step === "form" ? (
          <>
            <DialogTitle className="font-serif text-2xl font-normal text-foreground/90 mb-1">
              before we begin
            </DialogTitle>
            <p className="text-sm text-foreground/50 mb-8">
              no real info needed. this just helps us show up better for you.
            </p>

            {/* Call name */}
            <div className="mb-6">
              <label className="block text-sm text-foreground/60 mb-2" htmlFor="callName">
                what should we call you? <span className="text-foreground/35">(optional)</span>
              </label>
              <input
                id="callName"
                type="text"
                placeholder="a nickname, anything…"
                maxLength={30}
                value={form.callName}
                onChange={(e) => setForm((f) => ({ ...f, callName: e.target.value }))}
                className="w-full bg-transparent border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground/80 placeholder:text-foreground/30 focus:outline-none focus:border-primary/60 transition-colors"
                data-testid="input-call-name"
              />
            </div>

            {/* Session type */}
            <div className="mb-6">
              <p className="text-sm text-foreground/60 mb-3">
                how would you like to talk? <span className="text-destructive/60">*</span>
              </p>
              <div className="flex gap-3">
                {(["chat", "voice"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, sessionType: t }))}
                    className={`flex-1 py-3 px-4 rounded-xl border text-sm transition-all duration-200 ${
                      form.sessionType === t
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border/50 text-foreground/60 hover:border-primary/40"
                    }`}
                    data-testid={`button-session-type-${t}`}
                  >
                    {t === "chat" ? "💬 text chat" : "🎙 voice call"}
                  </button>
                ))}
              </div>
            </div>

            {/* Timing */}
            <div className="mb-6">
              <p className="text-sm text-foreground/60 mb-3">
                when are you thinking? <span className="text-destructive/60">*</span>
              </p>
              <div className="flex gap-3">
                {(["now", "schedule"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, timing: t }))}
                    className={`flex-1 py-3 px-4 rounded-xl border text-sm transition-all duration-200 ${
                      form.timing === t
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border/50 text-foreground/60 hover:border-primary/40"
                    }`}
                    data-testid={`button-timing-${t}`}
                  >
                    {t === "now" ? "right now" : "schedule a time"}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional note */}
            <div className="mb-8">
              <label className="block text-sm text-foreground/60 mb-2" htmlFor="whatsBringing">
                anything you'd like us to know? <span className="text-foreground/35">(optional)</span>
              </label>
              <Textarea
                id="whatsBringing"
                placeholder="no pressure — even a word or two helps…"
                maxLength={200}
                rows={3}
                value={form.whatsBringing}
                onChange={(e) => setForm((f) => ({ ...f, whatsBringing: e.target.value }))}
                className="bg-transparent border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground/80 placeholder:text-foreground/30 focus:outline-none focus:border-primary/60 transition-colors resize-none"
                data-testid="textarea-whats-bringing"
              />
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!isFormValid}
              className="w-full rounded-full py-6 text-base bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              data-testid="button-continue-to-telegram"
            >
              continue →
            </Button>

            <p className="text-center text-xs text-foreground/35 mt-4">
              you'll be taken to our telegram bot to arrange payment & timing
            </p>
          </>
        ) : (
          <>
            <DialogTitle className="font-serif text-2xl font-normal text-foreground/90 mb-1">
              opening telegram…
            </DialogTitle>
            <p className="text-sm text-foreground/55 mb-8 leading-relaxed">
              if it didn't open automatically, tap the button below.
              the bot will walk you through the rest — payment, timing, and a reminder before your session.
            </p>
            <Button
              onClick={() => {
                const parts: string[] = [];
                if (form.callName.trim()) parts.push(`name:${form.callName.trim().replace(/\s+/g, "_")}`);
                parts.push(`type:${form.sessionType}`);
                parts.push(`when:${form.timing}`);
                window.open(`https://t.me/dengarme_bot?start=${parts.join("_")}`, "_blank", "noopener,noreferrer");
              }}
              className="w-full rounded-full py-6 text-base bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300"
              data-testid="button-open-telegram"
            >
              open telegram bot
            </Button>
            <button
              onClick={handleClose}
              className="w-full mt-3 text-sm text-foreground/40 hover:text-foreground/60 transition-colors py-2"
              data-testid="button-close-modal"
            >
              go back to the page
            </button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
