import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import SayHiModal from "@/components/SayHiModal";

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => {
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              if (domRef.current) domRef.current.classList.add("visible");
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={domRef} className="fade-up">
      {children}
    </div>
  );
};

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center bg-background text-foreground overflow-x-hidden lowercase">
      
      {/* Noise overlay for texture */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.015] mix-blend-overlay" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}></div>

      {/* SECTION 1 — HERO */}
      <section className="w-full max-w-4xl min-h-[90dvh] flex flex-col justify-center px-6 md:px-12 py-24 md:py-32 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-gradient-to-b from-primary/10 to-transparent blur-3xl -z-10 rounded-full" />
        <FadeIn>
          <div className="space-y-8 md:space-y-12">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground/90 leading-[1.1]" data-testid="text-hero-headline">
                a safe space to<br className="hidden md:block" /> luah apa saja
              </h1>
              <p className="text-xl md:text-2xl text-foreground/60 font-light" data-testid="text-hero-subtext">
                no name. no identity. no judgment.
              </p>
            </div>
            
            <div className="space-y-6 pt-4">
              <Button 
                onClick={() => setModalOpen(true)}
                size="lg" 
                className="rounded-full px-10 py-7 text-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                data-testid="button-say-hi-hero"
              >
                say hi
              </Button>
              <p className="text-sm md:text-base text-foreground/50 tracking-wide" data-testid="text-hero-supporting">
                just a conversation, nothing more 🤍
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 2 — EMOTIONAL MIRROR */}
      <section className="w-full max-w-2xl px-6 md:px-12 py-24 md:py-32">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-serif mb-8 text-primary" data-testid="text-mirror-title">maybe it's been heavy</h2>
          <div className="space-y-2 text-lg md:text-xl text-foreground/70 leading-relaxed font-light" data-testid="text-mirror-body">
            <p>you keep things inside</p>
            <p>because you don't want to burden anyone</p>
            <p>because you don't know who to talk to</p>
            <p>and somehow…</p>
            <p className="pt-4 text-foreground/90 font-normal">you end up carrying it alone</p>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 3 — PERMISSION */}
      <section className="w-full max-w-2xl px-6 md:px-12 py-24 md:py-32">
        <FadeIn>
          <div className="pl-6 md:pl-12 border-l border-primary/30">
            <h2 className="text-2xl md:text-3xl font-serif mb-8 text-foreground/80" data-testid="text-permission-title">you don't have to fix anything here</h2>
            <div className="space-y-2 text-lg md:text-xl text-foreground/70 font-light" data-testid="text-permission-body">
              <p>this is not therapy</p>
              <p>this is not advice</p>
              <p>you can just talk</p>
              <p>slowly</p>
              <p>at your own pace</p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 4 — ANONYMITY (Core USP) */}
      <section className="w-full max-w-4xl px-6 md:px-12 py-32 md:py-40 relative">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 -z-10" />
        <FadeIn>
          <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-6" data-testid="text-anonymity-title">your privacy comes first</h2>
              <p className="text-lg text-foreground/60 italic" data-testid="text-anonymity-closing">
                just you and a quiet conversation
              </p>
            </div>
            <ul className="space-y-6 text-lg md:text-xl text-foreground/80 font-light" data-testid="list-anonymity-bullets">
              <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> no real name</li>
              <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> no personal details</li>
              <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> no identity on either side</li>
              <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> no recording</li>
            </ul>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 5 — HOW IT WORKS */}
      <section className="w-full max-w-3xl px-6 md:px-12 py-24 md:py-32">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-serif mb-16 text-center" data-testid="text-how-it-works-title">how it usually goes</h2>
          <div className="grid sm:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto text-sm">1</div>
              <p className="text-foreground/70" data-testid="text-step-1">reach out — say as little or as much as you want</p>
            </div>
            <div className="space-y-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto text-sm">2</div>
              <p className="text-foreground/70" data-testid="text-step-2">choose a time — chat or voice</p>
            </div>
            <div className="space-y-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto text-sm">3</div>
              <p className="text-foreground/70" data-testid="text-step-3">talk — that's it</p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 5b — SERVICES */}
      <section className="w-full max-w-4xl px-6 md:px-12 py-24 md:py-32">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-serif mb-16 text-foreground/80" data-testid="text-services-title">what we offer</h2>
          <div className="grid md:grid-cols-3 gap-10 md:gap-12">
            <div className="space-y-4" data-testid="card-service-1">
              <div className="w-8 h-px bg-primary" />
              <h3 className="font-serif text-xl text-foreground/90">emotional venting space</h3>
              <p className="text-sm md:text-base text-foreground/55 font-light leading-relaxed">
                express your feelings openly without fear of judgment — a healthy outlet for whatever you've been holding inside.
              </p>
            </div>
            <div className="space-y-4" data-testid="card-service-2">
              <div className="w-8 h-px bg-primary" />
              <h3 className="font-serif text-xl text-foreground/90">safe space for expression</h3>
              <p className="text-sm md:text-base text-foreground/55 font-light leading-relaxed">
                a secure place designed for sharing your inner thoughts — anonymously, safely, at whatever pace feels right.
              </p>
            </div>
            <div className="space-y-4" data-testid="card-service-3">
              <div className="w-8 h-px bg-primary" />
              <h3 className="font-serif text-xl text-foreground/90">judgment-free zone</h3>
              <p className="text-sm md:text-base text-foreground/55 font-light leading-relaxed">
                your experiences are heard and respected here — no criticism, no labels, no conditions.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 5c — PRICING */}
      <section className="w-full max-w-4xl px-6 md:px-12 py-20 md:py-28">
        <FadeIn>
          <div className="border border-border/40 rounded-2xl px-8 md:px-14 py-10 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest text-foreground/40 font-light">one simple price</p>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-5xl md:text-6xl text-foreground/90" data-testid="text-price">rm25</span>
                <span className="text-foreground/45 font-light text-lg">/ 30 minutes</span>
              </div>
              <p className="text-sm text-foreground/45 font-light pt-1">chat or voice · no hidden fees · pay via telegram</p>
            </div>
            <div className="shrink-0">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full border border-primary/50 text-primary px-8 py-4 text-sm hover:bg-primary/10 transition-all duration-300"
                data-testid="button-get-started-pricing"
              >
                get started
              </button>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 5d — BOT WALKTHROUGH */}
      <section className="w-full max-w-3xl px-6 md:px-12 py-20 md:py-28">
        <FadeIn>
          <p className="text-xs uppercase tracking-widest text-foreground/35 font-light mb-10">inside telegram</p>
          <div className="space-y-0">
            {[
              {
                step: "01",
                title: "the bot says hello",
                detail: "it picks up your preferences from the form — session type, timing, your note — so you don't have to repeat yourself.",
              },
              {
                step: "02",
                title: "you complete payment",
                detail: "rm25 via a secure link. no card details stored, no name required. just a telegram account.",
              },
              {
                step: "03",
                title: "your session is confirmed",
                detail: "if you chose now, a listener connects shortly. if you scheduled, the bot locks in your slot and sends both of you a time.",
              },
              {
                step: "04",
                title: "reminders, handled",
                detail: "the bot reminds you and the listener before your session. no admin, no back-and-forth.",
              },
              {
                step: "05",
                title: "you talk",
                detail: "via telegram voice call or chat — whichever you chose. that's the whole thing.",
              },
            ].map(({ step, title, detail }, i, arr) => (
              <div key={i} className="relative flex gap-6 md:gap-10">
                {/* vertical connector line */}
                <div className="flex flex-col items-center">
                  <div className="w-px flex-1 bg-border/30" style={{ visibility: i === 0 ? "hidden" : "visible" }} />
                  <div className="w-2 h-2 rounded-full bg-primary/50 shrink-0 my-1" />
                  <div className="w-px flex-1 bg-border/30" style={{ visibility: i === arr.length - 1 ? "hidden" : "visible" }} />
                </div>
                <div className="pb-10 pt-0.5">
                  <span className="text-[10px] uppercase tracking-widest text-foreground/30 font-light">{step}</span>
                  <p className="font-serif text-lg md:text-xl text-foreground/85 mt-1 mb-2">{title}</p>
                  <p className="text-sm md:text-base text-foreground/50 font-light leading-relaxed">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* SECTION 5e — ABOUT THE LISTENER */}
      <section className="w-full max-w-2xl px-6 md:px-12 py-24 md:py-32">
        <FadeIn>
          <p className="text-xs uppercase tracking-widest text-foreground/35 font-light mb-8">who's listening</p>
          <div className="space-y-6 text-foreground/65 font-light text-lg md:text-xl leading-relaxed">
            <p>
              on the other side is a real person —<br />
              someone who chose to be here.
            </p>
            <p className="text-foreground/50">
              not a chatbot. not a script.<br />
              just someone who knows what it's like<br />
              to need a space that doesn't exist yet.
            </p>
            <p className="text-foreground/50">
              they won't remember your name.<br />
              they won't share what you said.<br />
              they'll just listen.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 6 — REASSURANCE */}
      <section className="w-full max-w-2xl px-6 md:px-12 py-24 md:py-32 text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-serif mb-8 text-primary" data-testid="text-reassurance-title">most people just need to be heard</h2>
          <div className="space-y-3 text-lg md:text-xl text-foreground/70 font-light" data-testid="text-reassurance-body">
            <p>you're not weak for feeling this way</p>
            <p>you're not too much</p>
            <p>sometimes the relief</p>
            <p>comes from finally saying it out loud</p>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 6b — FAQ */}
      <section className="w-full max-w-2xl px-6 md:px-12 py-24 md:py-32">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-serif mb-14 text-foreground/80" data-testid="text-faq-title">things people wonder about</h2>
          <div className="space-y-10" data-testid="list-faq">
            {[
              {
                q: "will i be judged?",
                a: "no. that's the whole point. whoever you are, whatever you're carrying — you won't be met with advice you didn't ask for, or opinions about your choices.",
              },
              {
                q: "is it really anonymous?",
                a: "yes. you don't need to share your name, your face, or anything that identifies you. the listener doesn't either.",
              },
              {
                q: "what if i don't know what to say?",
                a: "that's okay. you can start with 'i don't know where to begin' — that's enough. we'll go from there together.",
              },
              {
                q: "what if i need to cancel?",
                a: "life happens. just let us know via telegram and we'll sort it out, no questions asked.",
              },
              {
                q: "is this therapy?",
                a: "no. dengar.me is peer support — a real human who listens, without clinical frameworks or diagnoses. if you need professional help, we'll gently point you in the right direction.",
              },
            ].map(({ q, a }, i) => (
              <div key={i} className="border-b border-border/30 pb-10 last:border-0 last:pb-0" data-testid={`faq-item-${i}`}>
                <p className="font-serif text-lg md:text-xl text-foreground/85 mb-3">{q}</p>
                <p className="text-sm md:text-base text-foreground/55 font-light leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* SECTION 7 — SOFT CTA */}
      <section className="w-full max-w-4xl px-6 md:px-12 py-32 md:py-40 text-center flex flex-col items-center">
        <FadeIn>
          <p className="text-2xl md:text-3xl font-serif text-foreground/80 mb-10" data-testid="text-cta-statement">
            if today feels like one of those days
          </p>
          <Button 
            onClick={() => setModalOpen(true)}
            size="lg" 
            className="rounded-full px-10 py-7 text-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            data-testid="button-say-hi-footer"
          >
            say hi 🤍
          </Button>
        </FadeIn>
      </section>

      {/* SECTION 8 — DISCLAIMER */}
      <footer className="w-full px-6 py-12 mt-auto border-t border-border/40">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs md:text-sm text-foreground/40 leading-relaxed" data-testid="text-disclaimer">
            Dengar.me provides peer support only. This is not professional therapy or medical advice. <br className="hidden md:block"/>
            If you are in crisis, please reach out to: Befrienders Malaysia: 03‑7627 2929
          </p>
        </div>
      </footer>

      <SayHiModal open={modalOpen} onClose={() => setModalOpen(false)} />

    </div>
  );
}