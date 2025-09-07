import Image from "next/image";
import Hero from "@/components/Hero";
import { AuroraBackground } from "@/components/ui/aurora-background";

export default function Home() {
  return (
    <div className="min-h-screen dark bg-gradient-to-br from-neutral-950 to-neutral-900">
      <AuroraBackground>
        <div className="relative ">
          {/* <LandingNav /> */}
          <main className="min-h-full ">
            <Hero />
          </main>
          {/* <Footer /> */}
        </div>
      </AuroraBackground>
    </div>
  );
}
