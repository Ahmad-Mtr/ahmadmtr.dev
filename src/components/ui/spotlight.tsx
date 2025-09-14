// This is a modified version of the spotlight component from Aceternity UI.
// https://ui.aceternity.com/components/spotlight

import React from "react";
import { cn } from "@/lib/utils";

type SpotlightProps = {
  className?: string;
  fill?: string;
};

export const Spotlight = ({ className, fill }: SpotlightProps) => {
  return (
    <svg
      className={cn(
        "animate-spotlight pointer-events-none absolute z-[1]  h-[169%] w-[138%] lg:w-[84%] opacity-0",
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <g filter="url(#filter)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={fill}
          fillOpacity="0.21"
        ></ellipse>
      </g>
      <defs>
        <filter
          id="filter"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          ></feBlend>
          <feGaussianBlur
            stdDeviation="151"
            result="effect1_foregroundBlur_1065_8"
          ></feGaussianBlur>
        </filter>
      </defs>
    </svg>
  );
};

export const Spotlights = ({ className, fill }: SpotlightProps) => {
  return (
    <>
      {/* <Spotlight
        className={cn(
          "-top-40 left-0  md:-top-120 md:left-180 lg:w-[100%] fill-geebung-400/80",
          className
        )}
      />
      <Spotlight
        className={cn(
          "-top-40 left-0  md:-top-130 md:left-150 lg:w-[90%] fill-green-500",
          className
        )}
      /> */}

      {/* <Spotlight className={cn("-top-20   right-0   md:top-20 md:right-60", className)} fill={fill || "cyan"} />
      <Spotlight className={cn("top-20    left-0    md:top-40 md:left-60", className)} fill={fill || "fuchsia"} />
      <Spotlight className={cn("top-40    right-0   md:top-60 md:right-60", className)} fill="indigo" />
      */}

      <Spotlight
        className={cn(
          "top-40 left-0  md:top-0 md:-left-20 fill-geebung-500/80",
          className
        )}
      />
      <Spotlight
        className={cn(
          "top-20 left-0  md:top-0 md:left-0 fill-green-400",
          className
        )}
      />
    </>
  );
};
