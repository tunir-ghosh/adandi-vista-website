import { useEffect, useState } from "react";
import logo from "@/assets/brochure/anandi-logo.png";

export function SplashScreen() {
  const [stage, setStage] = useState<"in" | "hold" | "out" | "done">("in");

  useEffect(() => {
    const t1 = setTimeout(() => setStage("hold"), 1200);
    const t2 = setTimeout(() => setStage("out"), 5000);
    const t3 = setTimeout(() => setStage("done"), 6000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (stage === "done") return null;

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center transition-opacity duration-1000"
      style={{
        background: "var(--gradient-hero)",
        opacity: stage === "out" ? 0 : 1,
        pointerEvents: stage === "out" ? "none" : "auto",
      }}
      aria-hidden={stage === "out"}
    >
      {/* radial gold glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in oklab, var(--gold) 18%, transparent), transparent 60%)",
        }}
      />

      <div className="relative flex flex-col items-center text-center px-6">
        <div
          className="glass-strong rounded-full p-8 mb-8 animate-[fade-up_1s_cubic-bezier(0.16,1,0.3,1)_both]"
          style={{ boxShadow: "var(--shadow-gold)" }}
        >
          <img
            src={logo}
            alt="Anandi Vista"
            width={160}
            height={160}
            className="h-32 w-32 sm:h-40 sm:w-40 object-contain"
            style={{ filter: "drop-shadow(0 0 24px color-mix(in oklab, var(--gold) 50%, transparent))" }}
          />
        </div>

        <p
          className="text-xs uppercase tracking-[0.45em] text-[var(--gold)] mb-4 animate-[fade-up_1s_0.3s_cubic-bezier(0.16,1,0.3,1)_both]"
        >
          Presenting
        </p>

        <h1 className="font-display text-6xl sm:text-8xl leading-none mb-5 animate-[fade-up_1.1s_0.5s_cubic-bezier(0.16,1,0.3,1)_both]">
          <span className="gold-shimmer italic">Anandi Vista</span>
        </h1>

        <div
          className="hairline w-48 mb-5 animate-[fade-up_0.9s_0.9s_cubic-bezier(0.16,1,0.3,1)_both]"
        />

        <p className="font-display italic text-lg sm:text-2xl text-foreground/80 mb-2 animate-[fade-up_0.9s_1.1s_cubic-bezier(0.16,1,0.3,1)_both]">
          A Moment in Modern Living
        </p>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground animate-[fade-up_0.9s_1.4s_cubic-bezier(0.16,1,0.3,1)_both]">
          By Rechi Nirmaan Pvt. Ltd.
        </p>

        {/* progress bar */}
        <div className="mt-12 h-px w-64 bg-[color:var(--border)] overflow-hidden rounded-full">
          <div
            className="h-full"
            style={{
              background: "var(--gradient-gold)",
              width: "100%",
              transformOrigin: "left",
              animation: "splash-progress 5s linear forwards",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes splash-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
