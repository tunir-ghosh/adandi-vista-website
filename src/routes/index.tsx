import { createFileRoute } from "@tanstack/react-router";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Overview } from "@/components/landing/Overview";
import { Residences } from "@/components/landing/Residences";
import { FloorPlan } from "@/components/landing/FloorPlan";
import { Parallax } from "@/components/landing/Parallax";
import { Amenities } from "@/components/landing/Amenities";
import { MetroMap } from "@/components/landing/MetroMap";
import { Specs } from "@/components/landing/Specs";
import { Contact } from "@/components/landing/Contact";
import { SplashScreen } from "@/components/landing/SplashScreen";
import { useReveal } from "@/hooks/useReveal";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Anandi Vista — Luxury G+7 Residences in Bablatala, Kolkata" },
      { name: "description", content: "Anandi Vista by Rechi Nirmaan Pvt. Ltd. — premium 2 & 3 BHK residences (1227–1539 sq.ft.) in Bablatala, Kolkata. Cinematic architecture, curated amenities." },
      { property: "og:title", content: "Anandi Vista — Luxury Living in Kolkata" },
      { property: "og:description", content: "G+7 storied luxury tower with 2 & 3 BHK residences in Bablatala, Kolkata." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Page() {
  useReveal();
  return (
    <main className="relative">
      <SplashScreen />
      <Nav />
      <Hero />
      <Overview />
      <Residences />
      <FloorPlan />
      <Parallax />
      <Amenities />
      <MetroMap />
      <Specs />
      <Contact />
    </main>
  );
}

function Index() {
  return (
    <ThemeProvider>
      <Page />
    </ThemeProvider>
  );
}
