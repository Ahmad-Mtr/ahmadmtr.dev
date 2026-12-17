import { Fragment, useLayoutEffect, useRef } from "react";
import { BEAMS } from "@/components/magicui/beams";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";
import CTA from "./CTA";

const heroLines = ["Crafting user-centric experiences", "for Web, Mobile, and UI"].map(
  (line) => line.split(" "),
);

const GLOWS = [
  { opacity: 0.6, delay: 0.3, className: "text-temerald-200/60 blur-xs" },
  { opacity: 0.4, delay: 0.4, className: "text-temerald-400/40 blur-md" },
  { opacity: 0.2, delay: 0.5, className: "text-temerald-500/20 blur-lg" },
];

const WordReveal = ({ word, delay }: { word: string; delay: number }) => (
  <span data-word={word} className="relative inline-block">
    {/* The glows are generated content, so they are never selected, copied or read out. */}
    {GLOWS.map((glow) => (
      <m.span
        key={glow.delay}
        aria-hidden="true"
        data-text={word}
        initial={{ opacity: 0 }}
        animate={{ opacity: glow.opacity }}
        transition={{
          duration: 2.4,
          delay: delay + glow.delay,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className={cn(
          "pointer-events-none absolute inset-0 hidden before:content-[attr(data-text)] md:block",
          glow.className,
        )}
      />
    ))}
    {/* Each word clips its own slice of one heading-wide gradient. Clipping on the heading
        instead breaks in Chromium, which ignores the words' opacity and blur when masking. */}
    <m.span
      initial={{ opacity: 0, filter: "blur(8px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 bg-linear-to-r from-foreground to-temerald-400 bg-size-[var(--heading-width,100%)_100%] bg-position-[calc(var(--word-x,0px)*-1)_0] bg-clip-text bg-no-repeat text-transparent"
    >
      {word}
    </m.span>
  </span>
);

const HeroHeading = () => {
  const ref = useRef<HTMLSpanElement>(null);

  // Tell every word where it sits, so that its slice of the gradient lines up with the rest.
  useLayoutEffect(() => {
    const heading = ref.current;
    if (!heading) return;
    const words = [...heading.querySelectorAll<HTMLElement>("[data-word]")];

    const align = () => {
      const offsets = words.map((word) => word.offsetLeft);
      heading.style.setProperty("--heading-width", `${heading.offsetWidth}px`);
      words.forEach((word, i) => word.style.setProperty("--word-x", `${offsets[i]}px`));
    };

    align();
    // Words are observed too: a font swap can move them without resizing the heading.
    const observer = new ResizeObserver(align);
    [heading, ...words].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  let wordIndex = 0;
  return (
    <h1
      className="mx-auto text-4xl font-light tracking-normal selection:bg-primary selection:text-primary-foreground md:text-6xl"
      style={{
        filter: `drop-shadow(0 0 10px oklch(0.9253 0.0797 156.69 / 0.4))`,
        lineHeight: "1.2",
        textRendering: "optimizeLegibility",
      }}
    >
      <span ref={ref} className="relative flex flex-col gap-1 md:gap-2">
        {heroLines.map((words, line) => (
          <span key={line} className="block">
            {/* Real spaces, so that the text copies and reads as a sentence. */}
            {words.map((word) => (
              <Fragment key={word}>
                <WordReveal word={word} delay={wordIndex++ * 0.25 + 0.9} />{" "}
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
};

const Hero = () => {
  return (
    <section className="min-h-screen w-screen">
      <BEAMS>
        <img
          src="/ambient-lights.svg"
          alt=""
          className="hidden md:block absolute inset-0 object-cover object-center bg-no-repeat opacity-10 w-full h-full"
        />
        <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center text-center p-4 space-y-6 md:space-y-16">
          <HeroHeading />
          <CTA className="" />
        </div>
      </BEAMS>
    </section>
  );
};

export default Hero;
