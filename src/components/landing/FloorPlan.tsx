import plan from "@/assets/brochure/floor-plan.jpg";

const flats = [
  { id: "A", area: "1,539" },
  { id: "B", area: "1,502" },
  { id: "C", area: "1,308" },
  { id: "D", area: "1,227" },
  { id: "E", area: "1,539" },
  { id: "F", area: "1,502" },
];

export function FloorPlan() {
  return (
    <section id="floor-plan" className="relative py-28 sm:py-36 bg-[color:var(--secondary)]/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-4">Typical Floor Plan</p>
          <h2 className="font-display text-4xl sm:text-6xl leading-tight">
            Six homes per floor, <span className="gold-text italic">each one considered.</span>
          </h2>
          <p className="text-muted-foreground mt-5">
            A symmetric G+7 layout with two lifts, central corridor and dedicated puja rooms — six configurations spanning 1,227 to 1,539 sq.ft.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <article className="reveal lg:col-span-2 glass rounded-3xl overflow-hidden">
            <div className="bg-white p-3">
              <img
                src={plan}
                alt="Anandi Vista typical floor plan with flats A through F"
                className="w-full h-auto block"
                loading="lazy"
                width={1900}
                height={1880}
              />
            </div>
          </article>

          <aside className="reveal glass rounded-3xl p-8 flex flex-col" style={{ transitionDelay: "120ms" }}>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-4">Flat Areas</p>
            <h3 className="font-display text-3xl mb-6">Configuration matrix</h3>
            <div className="hairline mb-6" />
            <ul className="space-y-3 flex-1">
              {flats.map((f) => (
                <li key={f.id} className="flex items-center justify-between glass rounded-xl px-4 py-3">
                  <span className="flex items-center gap-3">
                    <span
                      className="h-9 w-9 rounded-lg grid place-items-center font-display text-lg text-[var(--primary-foreground)]"
                      style={{ background: "var(--gradient-gold)" }}
                    >
                      {f.id}
                    </span>
                    <span className="text-sm text-muted-foreground">Flat {f.id}</span>
                  </span>
                  <span className="font-display text-xl gold-text">{f.area} <span className="text-xs text-muted-foreground font-sans">sq.ft.</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-muted-foreground">
              All units feature 2 lifts (1550 × 1800), a 2500mm wide central corridor and dedicated puja rooms.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
