import { createFileRoute } from "@tanstack/react-router"
import Nav from "@/components/Nav"
import Socials from "@/components/Socials"
import { Spotlights } from "@/components/ui/spotlight"

export const Route = createFileRoute("/work")({
  head: () => ({ meta: [{ title: "Work | AhmadMtr.dev" }] }),
  component: WorkPage,
})

function WorkPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Spotlights className="hidden md:block" />
      <div className="relative">
        <Nav />
        <main id="main" tabIndex={-1} className="min-h-screen outline-none">
          <h1 className="sr-only">Work</h1>
        </main>
        <Socials />
      </div>
    </div>
  )
}
