import { createFileRoute } from "@tanstack/react-router"
import { seo } from "@/lib/seo"
import Nav from "@/components/Nav"
import Socials from "@/components/Socials"

export const Route = createFileRoute("/work")({
  head: () => seo("work"),
  component: WorkPage,
})

function WorkPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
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
