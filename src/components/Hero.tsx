import React from "react";
import { BEAMS } from "@/components/magicui/beams";
import Image from "next/image";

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
          <h2 className="text-4xl font-light tracking-normal mx-auto md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-foreground  to-temerald-400">
            <span className="">
              Crafting user-centric experiences <br /> for Web, Mobile, and UI
            </span>
          </h2>
        </div>
      </BEAMS>
    </div>
  );
};

export default Hero;
