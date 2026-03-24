
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Menu } from "@/components/Menu";
import { Reviews } from "@/components/Reviews";
import { LocationHours } from "@/components/LocationHours";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-accent/30 selection:text-primary">
      <Navigation />
      <Hero />
      <HowItWorks />
      <Menu />
      <Reviews />
      <LocationHours />
      <Contact />
      <Footer />
      <Toaster />
    </main>
  );
}
