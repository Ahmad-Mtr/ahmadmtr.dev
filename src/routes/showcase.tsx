import { createFileRoute } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"
import Nav from "@/components/Nav"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/showcase")({
  head: () => ({ meta: [{ title: "Showcase | AhmadMtr.dev" }] }),
  component: ShowcasePage,
})

const surfaces = [
  { name: "Near-black", className: "bg-[oklch(0.0672_0_0)] text-neutral-400" },
  { name: "White", className: "bg-white text-neutral-600" },
]

function ShowcasePage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none mx-auto flex max-w-5xl flex-col gap-10 px-4 pt-28 pb-16 md:px-8">
        <h1 className="text-3xl font-light md:text-4xl">Showcase</h1>

        <section aria-labelledby="led-button" className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 id="led-button" className="text-xl font-medium">
              LED button
            </h2>
            <p className="text-muted-foreground">
              Hover over it or tab to it to light the LEDs. On a touch screen, press it.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {surfaces.map((surface) => (
              <Surface key={surface.name} {...surface} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

function Surface({ name, className }: { name: string; className: string }) {
  return (
    <div className={cn("flex flex-col gap-10 rounded-xl border p-6 text-sm", className)}>
      <h3>{name}</h3>
      {/* The padding leaves room for the glow. */}
      <div className="flex flex-col items-center gap-16 px-6 pt-8 pb-16">
        <div className="flex flex-col items-center gap-6">
          <Button asChild variant="cta" size="cta" className="group">
            <a href="/contact">
              Talk to our team
              <ArrowRight className="size-4 stroke-2 transition-transform group-hover:translate-x-1 md:size-3" />
            </a>
          </Button>
          <span>Default</span>
        </div>
        <div className="flex flex-col items-center gap-6">
          <Button disabled variant="cta" size="cta" className="group">
            Talk to our team
            <ArrowRight className="size-4 stroke-2 md:size-3" />
          </Button>
          <span>Disabled</span>
        </div>
      </div>
    </div>
  )
}
