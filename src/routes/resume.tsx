import { createFileRoute } from "@tanstack/react-router";
import Nav from "@/components/Nav";
import Resume from "@/components/Resume";
import { seo } from "@/lib/seo";
import Socials from "@/components/Socials";

export const Route = createFileRoute("/resume")({
  head: () => seo("resume"),
  component: ResumePage,
});

function ResumePage() {
  return (
    // No overflow-hidden here: it would stop the left column from sticking.
    // --header is the height of the nav, which the first line of the grid is drawn under.
    <div className="min-h-screen bg-background [--header:4rem] md:[--header:4.25rem]">
      <div className="relative">
        <Nav blur={false} />
        {/* The top row of the grid. On one column the text would run through the logo, so there the
            row stays, and the page stops at its line. */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-20 h-(--header) border-b border-foreground/10 bg-background lg:absolute lg:bg-transparent"
        />
        <main id="main" tabIndex={-1} className="isolate outline-none">
          <Resume />
        </main>
        {/* Fixed to the right edge, where it would cover the text on a small screen. */}
        <div className="hidden lg:block">
          <Socials />
        </div>
      </div>
    </div>
  );
}
