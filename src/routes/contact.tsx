import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/components/Contact";
import Nav from "@/components/Nav";
import Socials from "@/components/Socials";
import { StarsBackground } from "@/components/StarsBackground";
import { Spotlights } from "@/components/ui/spotlight";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>) => ({
    title: typeof search.title === "string" ? search.title : undefined,
    message: typeof search.message === "string" ? search.message : undefined,
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarsBackground />
      <Spotlights className="hidden md:block" />
      <div className="relative">
        <Nav />
        <main
          id="main"
          tabIndex={-1}
          className="outline-none min-h-screen flex flex-col items-center isolate pt-16"
        >
          {/* Sized from its container, so the title runs edge to edge at any width. The numbers are
              Mona Sans semibold's: the text is 5.36em wide, and at a line height of 0.77 the
              baseline is the bottom of the box. Changing the words means a new font size. */}
          <div className="@container order-last overflow-y-clip self-stretch mx-6 md:mx-8">
            <h1 className="t-stagger-line [--stagger-distance:var(--distance-large)] ml-[-0.031em] pb-[0.016em] text-[18.6cqw] leading-[0.77] font-semibold tracking-[-0.04em] whitespace-nowrap bg-linear-to-t from-foreground to-muted-foreground/5  bg-clip-text text-transparent">
              Get in touch
            </h1>
          </div>
          <div className="w-full mb-auto md:mt-auto">
            <Contact />
          </div>
        </main>
        <Socials />
      </div>
    </div>
  );
}
