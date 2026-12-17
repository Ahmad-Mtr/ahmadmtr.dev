import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/components/Contact";
import Nav from "@/components/Nav";
import Socials from "@/components/Socials";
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
    <div className="min-h-screen bg-background overflow-hidden">
      <Spotlights className="hidden md:block" />
      <div className="relative">
        <Nav />
        <main
          id="main"
          tabIndex={-1}
          className="outline-none min-h-screen flex flex-col items-center justify-center isolate pt-16 pb-8"
        >
          <Contact />
          <div className="text-center w-full">
            <h1 className="text-[10rem] font-semibold text-foreground">
              Get in touch
            </h1>
          </div>
        </main>
        <Socials />
      </div>
    </div>
  );
}
