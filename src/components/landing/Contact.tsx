import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="mx-auto max-w-6xl px-6">
        <div className="glass-strong rounded-[2.5rem] p-10 sm:p-16 text-center reveal relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: "var(--gradient-gold)" }} />
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-5">Reserve Your Residence</p>
          <h2 className="font-display text-4xl sm:text-7xl leading-[0.95] mb-6">
            Your address<br /><span className="gold-shimmer italic">awaits.</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-lg">
            Limited residences. Private viewings by appointment with the developer.
          </p>

          <a href="tel:+919051800151" className="group inline-flex items-center gap-3 rounded-full px-9 py-4 text-base font-medium text-[var(--primary-foreground)] hover:scale-105 transition-transform" style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
            Book Now
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <div className="mt-14 grid sm:grid-cols-3 gap-4 text-left">
            {[
              { icon: Phone, label: "Call", value: "+91 90518 00151 · 83350 69027" },
              { icon: Mail, label: "Email", value: "rechiconstruction@yahoo.in" },
              { icon: MapPin, label: "Site", value: "Tetul Tala, Sourav Ganguly Avenue, Bablatala, Kolkata 700136" },
            ].map((c) => (
              <div key={c.label} className="glass rounded-2xl p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl grid place-items-center" style={{ background: "var(--gradient-gold)" }}>
                  <c.icon className="h-5 w-5 text-[var(--primary-foreground)]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</p>
                  <p className="font-medium">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Rechi Nirmaan Pvt. Ltd. — Promoter, Developer, Builder &amp; Govt. Contractor.</p>
          <p>220, Dumdum Park, Kolkata 700055 · www.rechiconstruction.in</p>
        </footer>
      </div>
    </section>
  );
}
