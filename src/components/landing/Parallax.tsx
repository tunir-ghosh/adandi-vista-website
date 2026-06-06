import { useEffect, useRef } from "react";
import detail from "@/assets/parallax-detail.jpg";

export function Parallax() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight) * 0.15;
      ref.current.style.backgroundPositionY = `${offset}px`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={ref} className="relative h-[60vh] bg-cover bg-center" style={{ backgroundImage: `url(${detail})` }} aria-hidden>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, var(--background) 0%, transparent 30%, transparent 70%, var(--background) 100%)" }} />
      <div className="relative z-10 h-full grid place-items-center px-6">
        <p className="font-display italic text-3xl sm:text-5xl text-center max-w-3xl text-foreground/90">
          “Architecture is the learned game, correct and magnificent, of forms assembled in the light.”
        </p>
      </div>
    </section>
  );
}
