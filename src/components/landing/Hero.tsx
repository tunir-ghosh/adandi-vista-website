import { useEffect, useRef } from "react";
import heroImg from "@/assets/brochure/building.jpg";
import { ArrowRight, MapPin } from "lucide-react";

export function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!imgRef.current) return;
      const y = window.scrollY;
      imgRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(${1 + y * 0.0003})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="relative min-h-screen overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div ref={imgRef} className="absolute inset-0 will-change-transform">
        <img
          src={heroImg}
          alt="Anandi Vista G+7 luxury residential tower in Bablatala, Kolkata"
          className="h-full w-full object-cover object-center opacity-90 dark:opacity-75"
          width={1920}
          height={1280}
        />
        {/* dark scrim for legibility, fades to background at the bottom */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, color-mix(in oklab, var(--background) 50%, transparent) 0%, color-mix(in oklab, var(--background) 20%, transparent) 35%, var(--background) 100%)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-40 pb-24 sm:pt-48 sm:pb-32 min-h-screen flex flex-col justify-end">
        <div className="max-w-3xl animate-[fade-up_1.2s_cubic-bezier(0.16,1,0.3,1)_both]">
          <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-[var(--gold)] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)] animate-pulse" />
            By Rechi Nirmaan Pvt. Ltd.
          </div>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] mb-6">
            A new architecture<br />
            of <span className="gold-shimmer italic">elevated living.</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
            G+7 storied residences in the heart of Bablatala, Kolkata. Curated 2 & 3 BHK homes from <span className="text-foreground font-medium">1,227 to 1,539 sq. ft.</span>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-[var(--primary-foreground)] hover:scale-[1.03] transition-transform" style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
              Book a Private Tour
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#overview" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium hover:scale-[1.03] transition-transform">
              Explore the project
            </a>
          </div>
          <div className="mt-10 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-[var(--gold)]" /> Bablatala, Kolkata · West Bengal
          </div>
        </div>
      </div>

      {/* floating glass stat */}
      <div className="hidden md:block absolute right-8 bottom-32 z-10 animate-[float_8s_ease-in-out_infinite]">
        <div className="glass rounded-2xl p-5 w-56">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Configuration</p>
          <p className="font-display text-3xl">G + 7</p>
          <div className="hairline my-3" />
          <p className="text-xs text-muted-foreground">2 & 3 BHK · 1227–1539 sq.ft.</p>
        </div>
      </div>
    </section>
  );
}
