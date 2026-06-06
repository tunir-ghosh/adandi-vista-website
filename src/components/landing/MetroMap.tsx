import metro from "@/assets/brochure/metro-map.jpg";
import site from "@/assets/brochure/site-map.jpg";
import { MapPin, TrainFront } from "lucide-react";

export function MetroMap() {
  return (
    <section id="location" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-4">Connectivity</p>
          <h2 className="font-display text-4xl sm:text-6xl leading-tight">
            At the heart of <span className="gold-text italic">everything.</span>
          </h2>
          <p className="text-muted-foreground mt-5">
            Tetul Tala, Sourav Ganguly Avenue · Bablatala, Kolkata 700136. Minutes from the airport, the New Town metro line and VIP Road.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <article className="reveal lg:col-span-3 glass rounded-3xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[color:var(--glass-border)]">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--gold)]" />
                <h3 className="font-display text-xl">Site Location Plan</h3>
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">01</span>
            </div>
            <div className="bg-white">
              <img
                src={site}
                alt="Anandi Vista site location plan with VIP Road, airport and surrounding landmarks"
                className="w-full h-auto block"
                loading="lazy"
                width={1500}
                height={1100}
              />
            </div>
          </article>

          <article className="reveal lg:col-span-2 glass rounded-3xl overflow-hidden" style={{ transitionDelay: "120ms" }}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-[color:var(--glass-border)]">
              <div className="flex items-center gap-2">
                <TrainFront className="h-4 w-4 text-[var(--gold)]" />
                <h3 className="font-display text-xl">Metro Station Map</h3>
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">02</span>
            </div>
            <div className="bg-white grid place-items-center p-2">
              <img
                src={metro}
                alt="Kolkata metro line with stations connecting Anandi Vista to the airport"
                className="w-full h-auto max-h-[640px] object-contain"
                loading="lazy"
                width={480}
                height={1100}
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
