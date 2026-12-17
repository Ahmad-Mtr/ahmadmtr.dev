import * as m from "motion/react-m";
import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const CTA = ({ className }: { className?: string }) => {
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 3.0, ease: [0.16, 1, 0.3, 1] }}
      style={{ willChange: "transform, opacity" }}
      className={cn("flex flex-col items-stretch gap-4 sm:flex-row sm:items-center", className)}
    >
      <Button asChild variant="cta" size="hero">
        <Link to="/contact" search={{ title: "Schedule a Meeting", message: undefined }}>
          Schedule a Meeting
        </Link>
      </Button>
      <Button asChild variant="secondary" size="hero">
        <Link to="/work">See My Work</Link>
      </Button>
    </m.div>
  );
};

export default CTA;
