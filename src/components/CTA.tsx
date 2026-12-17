import * as m from "motion/react-m";
import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { LiquidGlass } from "./ui/liquid-glass";

const CTA = ({ className }: { className?: string }) => {
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 3.0, ease: [0.16, 1, 0.3, 1] }}
      // No will-change on opacity: it would cut the glass off from the page behind it.
      className={cn(
        "flex flex-col items-stretch gap-4 sm:flex-row sm:items-center",
        className,
      )}
    >
      <Button asChild variant="cta" size="hero" className="rounded-lg">
        <Link
          to="/contact"
          search={{ title: "Schedule a Meeting", message: undefined }}
        >
          Schedule a Meeting
        </Link>
      </Button>

      {/* The glass replaces the button's blur and carries its gradient, so the colors stay on top.
          Focus is an outline, because the glass would refract a ring or a colored border. */}
      <Button
        asChild
        variant="secondary"
        size="hero"
        className="relative rounded-lg isolate bg-none backdrop-blur-none focus-visible:border-temerald-200/30 focus-visible:ring-0 focus-visible:outline-3 focus-visible:outline-ring/50 focus-visible:outline-solid"
      >
        <Link to="/work">
          {/* Inside the 1px border, so one pixel tighter than the button's rounded-xl. */}
          <LiquidGlass
            aria-hidden="true"
            radius={11}
            scale={66}
            aberration={7.5}
            bevelDepth={37}
            frost={2.8}
            tint={0}
            className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-foreground/10 to-background/5 btn-secondary-fill group-hover/button:from-temerald-400/20 group-hover/button:to-transparent"
          />
          See My Work
        </Link>
      </Button>
    </m.div>
  );
};

export default CTA;
