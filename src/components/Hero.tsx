import React from "react";
import { BEAMS } from "@/components/magicui/beams";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";
import useBrowser from "@/hooks/useBrowser";
import CTA from "./CTA";

const heroText = ["Crafting user-centric experiences", "for Web, Mobile, and UI"];

const WordReveal = ({
  children,
  delay = 0,
  className = "",
  isChromium,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  isChromium: boolean;
}) => {
  return (
    <span className={`relative inline-block ${className}`}>
      <m.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{
          duration: 2.4,
          delay: delay + 0.3,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        style={{ willChange: "transform, opacity, filter" }}
        aria-hidden="true"
        className="hidden md:block absolute inset-0 text-temerald-200/60 blur-xs"
      >
        {children}
      </m.span>
      <m.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{
          duration: 2.4,
          delay: delay + 0.4,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        aria-hidden="true"
        style={{ willChange: "transform, opacity, filter" }}
        className="hidden md:block absolute inset-0 text-temerald-400/40 blur-xs md:blur-md"
      >
        {children}
      </m.span>
      <m.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{
          duration: 2.4,
          delay: delay + 0.5,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        style={{ willChange: "transform, opacity, filter" }}
        aria-hidden="true"
        className="hidden md:block absolute inset-0 text-temerald-500/20 blur-sm md:blur-lg"
      >
        {children}
      </m.span>

      <m.span
        initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
        style={{
          willChange: "transform, opacity, filter",
          transform: "translate3d(0, 0, 0)",
          textRendering: "optimizeLegibility",
        }}
        className={cn(
          "relative z-10",
          isChromium &&
            "text-transparent bg-clip-text bg-gradient-to-r from-foreground to-temerald-200",
        )}
      >
        {children}
      </m.span>
    </span>
  );
};

const Hero = () => {
  const { isChromium } = useBrowser();
  return (
    <section className="min-h-screen w-screen">
      <BEAMS>
        <img
          src="/ambient-lights.svg"
          alt=""
          className="hidden md:block absolute inset-0 object-cover object-center bg-no-repeat opacity-10 w-full h-full"
        />
        <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center text-center p-4 space-y-6 md:space-y-16">
          <h1
            className="text-4xl font-light tracking-normal mx-auto md:text-6xl"
            style={{
              filter: `drop-shadow(0 0 10px oklch(0.9253 0.0797 156.69 / 0.4))`,
              lineHeight: "1.2",
              transform: "translate3d(0, 0, 0)",
              textRendering: "optimizeLegibility",
            }}
          >
            {/* The animated words are separate boxes with no spaces, so give the sentence as text. */}
            <span className="sr-only">{heroText.join(" ")}</span>
            <div
              aria-hidden="true"
              className="flex flex-col items-center gap-1 md:gap-2 text-transparent bg-clip-text bg-linear-to-r from-foreground to-temerald-400"
            >
              {heroText.map((line, index) => (
                <div
                  key={index}
                  className="flex-wrap flex justify-center gap-x-2 md:gap-x-4"
                >
                  {line.split(" ").map((word, wordIndex) => {
                    const totalWordsBeforeLine = heroText
                      .slice(0, index)
                      .reduce(
                        (acc, prevLine) => acc + prevLine.split(" ").length,
                        0,
                      );
                    const absoluteWordIndex = totalWordsBeforeLine + wordIndex;
                    return (
                      <WordReveal
                        key={`${index}-${wordIndex}`}
                        delay={absoluteWordIndex * 0.25 + 0.9}
                        className="inline-block"
                        isChromium={isChromium}
                      >
                        {word}
                      </WordReveal>
                    );
                  })}
                </div>
              ))}
            </div>
          </h1>
          <CTA className="" />
        </div>
      </BEAMS>
    </section>
  );
};

export default Hero;
