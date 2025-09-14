import React from "react";
import { Button } from "./ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
const CTA = ({ className }: { className?: string }) => {
  return (
    <Button
      size={"cta"}
      variant="default"
      className={cn(
        "bg-gradient-to-b from-foreground/10 to-transparent hover:from-temerald-400/20 hover:to-transparent text-foreground text-lg tracking-tight font-medium",
        "    transition-all",
        className
      )}
    >
      <Link href="/">Schedule a Meeting</Link>
    </Button>
  );
};

export default CTA;
