
import React from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
const CTA = ({ className }: { className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: 3.0,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        willChange: "transform, opacity",
      }}
    >
      <Button
        size={"cta"}
        variant="cta"
        className={cn(
          "bg-gradient-to-b from-foreground/10 to-background/5 hover:from-temerald-400/20 hover:to-transparent text-foreground/95 text-base tracking-normal font-medium border-t border-b border-temerald-200/30  duration-300 ease-in-out transition-colors",
          "backdrop-filter backdrop-blur-sm  transition-all",
          className
        )}
      >
        <Link href="mailto:ahmadmtr@protonmail.com">Schedule a Meeting</Link>
      </Button>
    </motion.div>
  );
};

export default CTA;
