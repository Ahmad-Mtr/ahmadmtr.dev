import About from "@/components/About";
import Hero from "@/components/Hero";
import { Spotlights } from "@/components/ui/spotlight";

export default function Home() {
  return (
    <div className="min-h-screen dark bg-background overflow-hidden">
      <Spotlights className="hidden md:block" />
      <div className="relative">
        {/* Nav */}
        <main className="flex flex-col justify-center items-center">
          <Hero />
          <About />
        </main>
        {/* Footer */}
      </div>
    </div>
  );
}
