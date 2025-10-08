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
      className={cn("size-6 md:size-7 rotate-60 text-temerald-200", className)}
      //   style={{ transform: "rotate(90deg)" }}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="40%" stopColor="oklch(0.8003 0.1821 151.71)" />
          <stop offset="80%" stopColor="oklch(0.8712 0.1363 154.45)" />
          <stop offset="100%" stopColor="currentColor" />
        </linearGradient>
      </defs>
      <path
        fill="url(#logoGradient)"
        d="m12.866 3l9.526 16.5a1 1 0 0 1-.866 1.5H2.474a1 1 0 0 1-.866-1.5L11.134 3a1 1 0 0 1 1.732 0"
      />
    </svg>
  );
}
