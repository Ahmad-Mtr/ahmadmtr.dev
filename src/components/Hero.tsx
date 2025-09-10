"use client";
import React from "react";
import { BEAMS } from "@/components/magicui/beams";
import Image from "next/image";

import { motion } from "motion/react";
const heroText = (
  <>
    Crafting user-centric experiences <br /> for Web, Mobile, and UI
  </>
);
const Hero = () => {
  return (
    <div className="min-h-screen w-screen ">
      <BEAMS>
        <Image
          src="/ambient-lights.svg"
          alt="Background Amibient Lights"
          fill
          fetchPriority="high"
          aria-hidden="true"
          className="hidden md:block absolute inset-0 object-cover object-center bg-no-repeat opacity-10 w-full"
        />
        <div className="relative z-10 w-full min-h-screen flex items-center justify-center text-center p-4">
          <h2
            className="text-4xl font-light tracking-normal mx-auto md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-foreground  to-temerald-400"
            style={{
              filter: `
              drop-shadow(0 0 5px oklch(0.9627 0.0425 158.08 / 0.2))
              drop-shadow(0 0 10px oklch(0.9253 0.0797 156.69 / 0.4))
              drop-shadow(0 0 30px oklch(0.8712 0.1363 154.45 / 0.2))
            `,
            }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r bg-clip-text text-transparent from-foreground to-temerald-500  blur-xs opacity-60"
            >
              {heroText}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r bg-clip-text text-transparent from-foreground to-temerald-500 blur-sm md:blur-md opacity-40"
            >
              {heroText}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r bg-clip-text text-transparent from-foreground to-temerald-500 blur-md md:blur-lg opacity-20"
            >
              {heroText}
            </span>

            <span className="relative z-20">{heroText}</span>
          </h2>
        </div>
      </BEAMS>
    </div>
  );
};

export default Hero;
