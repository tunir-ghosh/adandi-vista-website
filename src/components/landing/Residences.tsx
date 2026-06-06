const plans = [
  { type: "2 BHK", area: "1,227 sq.ft.", note: "Compact luxury · East-facing", features: ["2 Bedrooms", "2 Toilets", "Living + Dining", "Modular Kitchen"] },
  { type: "2 BHK Plus", area: "1,358 sq.ft.", note: "Extended balcony", features: ["2 Bedrooms", "2 Toilets", "Study Nook", "Utility Balcony"] },
  { type: "3 BHK", area: "1,539 sq.ft.", note: "Premium corner unit", features: ["3 Bedrooms", "3 Toilets", "Family Lounge", "Master Walk-in"] },
];

export function Residences() {
  return (
    <section id="residences" className="relative py-28 sm:py-36 bg-[color:var(--secondary)]/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-4">Floor Plans</p>
          <h2 className="font-display text-4xl sm:text-6xl leading-tight">Three ways to <span className="gold-text italic">come home.</span></h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <article key={p.type} className="reveal group glass rounded-3xl p-8 hover:-translate-y-2 transition-all duration-500" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="font-display text-3xl">{p.type}</h3>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">0{i + 1}</span>
              </div>
              <p className="font-display text-5xl gold-text mb-2">{p.area}</p>
              <p className="text-sm text-muted-foreground mb-6">{p.note}</p>
              <div className="hairline mb-6" />
              <ul className="space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-muted-foreground group-hover:text-foreground transition-colors">
                    <span className="h-1 w-1 rounded-full bg-[var(--gold)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-8 inline-flex text-sm font-medium text-[var(--gold)] hover:gap-3 gap-2 transition-all">
                Request floor plan →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
