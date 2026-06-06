import hall from "@/assets/amenity-hall.jpg";
import gym from "@/assets/amenity-gym.jpg";
import play from "@/assets/amenity-play.jpg";

const items = [
  { img: hall, title: "AC Community Hall", desc: "An air-conditioned banquet for celebrations, gatherings and curated events." },
  { img: gym, title: "Fully-Equipped Gym", desc: "Premium cardio and strength equipment in a moody, mirror-clad sanctuary." },
  { img: play, title: "Children's Play Area", desc: "A safe, joyful courtyard designed for little adventurers and quiet afternoons." },
];

export function Amenities() {
  return (
    <section id="amenities" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16 reveal">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-4">Amenities</p>
            <h2 className="font-display text-4xl sm:text-6xl leading-tight">A residence that <span className="gold-text italic">gives back.</span></h2>
          </div>
          <p className="text-muted-foreground max-w-sm">Thoughtful spaces that extend the comfort of your home into shared luxury.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <article key={item.title} className="reveal group relative overflow-hidden rounded-3xl glass" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="relative h-[420px] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  loading="lazy"
                  width={1200}
                  height={900}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0_0_0/0.85)] via-[oklch(0_0_0/0.2)] to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="glass-strong rounded-2xl p-5">
                  <p className="text-xs uppercase tracking-widest text-[var(--gold)] mb-2">0{i + 1}</p>
                  <h3 className="font-display text-2xl text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-white/75 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-32 transition-all duration-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal">
          {["Rooftop Garden", "24/7 Security", "Power Backup", "Visitor Lounge"].map((a) => (
            <div key={a} className="glass rounded-2xl px-5 py-4 text-sm flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[var(--gold)]" />
              {a}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
