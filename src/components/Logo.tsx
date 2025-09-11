import { cn } from "@/lib/utils";
import React from "react";
import type { SVGProps } from "react";

export default function Logo(
  props: SVGProps<SVGSVGElement>,
  className?: string
) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      {...props}
      className={cn("size-6 md:size-7 rotate-60 text-foreground", className)}
    //   style={{ transform: "rotate(90deg)" }}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.6602 0.1258 68.3)" />
          <stop offset="90%" stopColor="oklch(0.7226 0.1929 149.39)" />
          {/* <stop offset="100%" stopColor="currentColor" /> */}
        </linearGradient>
      </defs>
      <path
        fill="url(#logoGradient)"
        d="m12.866 3l9.526 16.5a1 1 0 0 1-.866 1.5H2.474a1 1 0 0 1-.866-1.5L11.134 3a1 1 0 0 1 1.732 0"
      />
    </svg>
  );
}
