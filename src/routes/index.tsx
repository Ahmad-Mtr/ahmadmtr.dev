import { createFileRoute } from "@tanstack/react-router"
import { seo } from "@/lib/seo"
import About from "@/components/About"
import Hero from "@/components/Hero"
import Nav from "@/components/Nav"
import Socials from "@/components/Socials"
import { Spotlights } from "@/components/ui/spotlight"

export const Route = createFileRoute("/")({ head: () => seo("home"), component: Home })

function Home() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Spotlights className="hidden md:block" />
      <div className="relative">
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none flex flex-col justify-center items-center isolate">
          <Hero />
          <About />
        </main>
        <Socials />
      </div>
    </div>
  )
}
