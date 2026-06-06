import interior from "@/assets/interior-living.jpg";

const stats = [
  { k: "G+7", v: "Storied Tower" },
  { k: "2 & 3", v: "BHK Configurations" },
  { k: "1227–1539", v: "Sq. Ft. Range" },
  { k: "RCC", v: "Framed Structure" },
];

export function Overview() {
  return (
    <section id="overview" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-4">The Vision</p>
            <h2 className="font-display text-4xl sm:text-6xl leading-tight mb-6">
              Where modern Kolkata meets <span className="gold-text italic">timeless craft.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Anandi Vista is a sculpted vertical address — a meticulously composed residence that pairs uncompromising engineering with the quiet refinement of curated interiors. Every detail, from the granite floors to the silent automatic lifts, is engineered for a life lived a little above the ordinary.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.k} className="glass rounded-2xl p-5">
                  <p className="font-display text-3xl gold-text">{s.k}</p>
                  <p className="text-sm text-muted-foreground mt-1">{s.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal relative">
            <div className="glass rounded-3xl p-3">
              <img src={interior} alt="Luxury interior with granite flooring" className="rounded-2xl w-full h-[520px] object-cover" loading="lazy" width={1600} height={1100} />
            </div>
            <div className="glass-strong absolute -bottom-8 -left-8 rounded-2xl p-5 max-w-xs hidden sm:block">
              <p className="text-xs uppercase tracking-widest text-[var(--gold)] mb-2">Signature Detail</p>
              <p className="font-display text-xl leading-snug">Imported granite flooring across living areas.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
