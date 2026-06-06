import { Building2, Layers, ArrowUpDown, Lightbulb, Droplets, ShieldCheck, DoorOpen, Sparkles } from "lucide-react";

const specs = [
  { icon: Building2, title: "Structure", desc: "RCC framed structure engineered to withstand seismic Zone III." },
  { icon: Layers, title: "Flooring", desc: "Premium granite in living/dining; vitrified tiles in bedrooms." },
  { icon: ArrowUpDown, title: "Lifts", desc: "Branded automatic passenger & service lifts with V3F drives." },
  { icon: Lightbulb, title: "Electrical", desc: "Concealed copper wiring, modular switches, ample power points." },
  { icon: Droplets, title: "Plumbing", desc: "CPVC piping with branded sanitary ware and CP fittings." },
  { icon: ShieldCheck, title: "Security", desc: "24×7 manned security, CCTV at common areas, intercom." },
  { icon: DoorOpen, title: "Doors & Windows", desc: "Engineered hardwood frames; powder-coated aluminium windows." },
  { icon: Sparkles, title: "Finishes", desc: "Putty-finished walls with premium acrylic emulsion paint." },
];

export function Specs() {
  return (
    <section id="specs" className="relative py-28 sm:py-36 bg-[color:var(--secondary)]/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-4">Specifications</p>
          <h2 className="font-display text-4xl sm:text-6xl leading-tight">Built with <span className="gold-text italic">obsession.</span></h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border)] rounded-3xl overflow-hidden glass-strong">
          {specs.map((s, i) => (
            <div key={s.title} className="reveal group p-7 bg-[color:var(--card)]/60 hover:bg-[color:var(--card)] transition-all duration-500" style={{ transitionDelay: `${i * 50}ms` }}>
              <div className="h-12 w-12 rounded-xl glass grid place-items-center mb-5 group-hover:rotate-6 transition-transform duration-500">
                <s.icon className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <h3 className="font-display text-xl mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
