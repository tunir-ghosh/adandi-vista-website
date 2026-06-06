import { useEffect, useState } from "react";
import { Moon, Sun, Phone } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const links = [
  { id: "overview", label: "Overview" },
  { id: "residences", label: "Residences" },
  { id: "floor-plan", label: "Floor Plan" },
  { id: "amenities", label: "Amenities" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav className={`glass rounded-full flex items-center justify-between px-4 sm:px-6 py-3 transition-all`}>
          <a href="#top" className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-full grid place-items-center" style={{ background: "var(--gradient-gold)" }}>
              <span className="font-display text-base font-bold text-[var(--primary-foreground)]">A</span>
            </span>
            <span className="font-display text-lg tracking-wide">Anandi <span className="gold-text">Vista</span></span>
          </a>

          <ul className="hidden lg:flex items-center gap-7 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="relative hover:text-foreground transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[var(--gold)] hover:after:w-full after:transition-all after:duration-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="glass rounded-full h-10 w-10 grid place-items-center hover:scale-105 transition-transform"
            >
              {theme === "dark" ? <Sun className="h-4 w-4 text-[var(--gold)]" /> : <Moon className="h-4 w-4 text-[var(--gold)]" />}
            </button>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] hover:scale-105 transition-transform"
              style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
            >
              <Phone className="h-4 w-4" /> Book Now
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              className="lg:hidden glass rounded-full h-10 w-10 grid place-items-center hover:scale-105 transition-transform"
            >
              <span className="block h-5 w-5 relative">
                <span className={`absolute left-0 right-0 h-0.5 bg-[var(--gold)] transition-transform duration-300 ${menuOpen ? "translate-y-1.5 rotate-45" : "-translate-y-1.5"}`} />
                <span className={`absolute left-0 right-0 h-0.5 bg-[var(--gold)] transition-opacity duration-300 ${menuOpen ? "opacity-0" : "opacity-100"}`} />
                <span className={`absolute left-0 right-0 h-0.5 bg-[var(--gold)] transition-transform duration-300 ${menuOpen ? "-translate-y-1.5 -rotate-45" : "translate-y-1.5"}`} />
              </span>
            </button>
          </div>
        </nav>

        <div className={`lg:hidden mt-3 transition-all duration-300 ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
          <div className="glass rounded-3xl p-4 space-y-4">
            <ul className="space-y-3 text-sm text-muted-foreground">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-4 py-3 hover:bg-[var(--background)] hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--gradient-gold)] px-5 py-3 text-sm font-medium text-[var(--primary-foreground)] shadow-[var(--shadow-gold)]"
            >
              <Phone className="h-4 w-4" /> Book Now
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
