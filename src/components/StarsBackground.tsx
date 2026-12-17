"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number | null;
  color: string;
}

const STAR_DENSITY = 0.0007; // white stars per CSS px² (~1450 at 1920x1080)
const TWINKLE_PROBABILITY = 0.85;
const MIN_TWINKLE_SPEED = 0.3;
const MAX_TWINKLE_SPEED = 0.7;

const COLORED_STAR_COUNT = 100; // in the first window, whatever its size
const COLORED_STAR_DENSITY = COLORED_STAR_COUNT / (1920 * 1080); // where the window grows
const COLORED_TWINKLE_PROBABILITY = 0.4;
const COLORED_STAR_COLORS = [
  "#E8F4FF", // blue-white
  "#FF996A", // orange-red
  "#d1ffff", // cyan
  "#f9b1f9", // magenta
  "#fff8d1", // gold
  "#6FC5FF",
  "#96B5FF",
  "#A1B4FF",
  "#FFCA9F",
  "#ff9e5d",
];

const rand = (min: number, max: number) => min + Math.random() * (max - min);

interface Area {
  x: number;
  y: number;
  width: number;
  height: number;
}

// Rounds up or down at random, so that many 1px resizes still add up to the right number of stars.
const countFor = (area: Area, density: number) =>
  Math.floor(area.width * area.height * density + Math.random());

function generateStars(area: Area, coloredCount: number): Star[] {
  const white = Array.from(
    { length: countFor(area, STAR_DENSITY) },
    (): Star => ({
      x: area.x + Math.random() * area.width,
      y: area.y + Math.random() * area.height,
      radius: rand(0.6, 0.65),
      opacity: rand(0.5, 1),
      twinkleSpeed:
        Math.random() < TWINKLE_PROBABILITY
          ? rand(MIN_TWINKLE_SPEED, MAX_TWINKLE_SPEED)
          : null,
      color: "#ffffff",
    }),
  );

  const colored = Array.from(
    { length: coloredCount },
    (): Star => ({
      x: area.x + Math.random() * area.width,
      y: area.y + Math.random() * area.height,
      radius: rand(0.55, 1.2),
      opacity: rand(0.2, 0.7),
      twinkleSpeed:
        Math.random() < COLORED_TWINKLE_PROBABILITY ? rand(0.8, 0.9) : null,
      color:
        COLORED_STAR_COLORS[
          Math.floor(Math.random() * COLORED_STAR_COLORS.length)
        ]!,
    }),
  );

  return [...white, ...colored]; // colored stars draw on top
}

export function StarsBackground({ visible = true }: { visible?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let stars: Star[] = [];
    let frameId = 0;
    // The area that has stars. It only grows, so a star never moves or disappears on resize.
    let filledWidth = 0;
    let filledHeight = 0;

    const fill = (area: Area) => {
      stars.push(...generateStars(area, countFor(area, COLORED_STAR_DENSITY)));
    };

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (filledWidth === 0 || filledHeight === 0) {
        stars = generateStars({ x: 0, y: 0, width, height }, COLORED_STAR_COUNT);
        filledWidth = width;
        filledHeight = height;
      }
      if (width > filledWidth) {
        fill({ x: filledWidth, y: 0, width: width - filledWidth, height: filledHeight });
        filledWidth = width;
      }
      if (height > filledHeight) {
        fill({ x: 0, y: filledHeight, width: filledWidth, height: height - filledHeight });
        filledHeight = height;
      }
      // Resizing a canvas clears it, so redraw before the browser paints.
      canvas.width = width;
      canvas.height = height;
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = Date.now() * 0.001;

      for (const star of stars) {
        ctx.globalAlpha =
          star.twinkleSpeed !== null
            ? 0.5 + Math.abs(Math.sin(t / star.twinkleSpeed) * 0.5)
            : star.opacity;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      draw();
      frameId = requestAnimationFrame(render);
    };

    resize();
    render();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "100lvh", // stays stable while mobile browser bars animate
        zIndex: -1,
        background: "#000",
        pointerEvents: "none",
        opacity: visible ? 1 : 0,
        visibility: visible ? "visible" : "hidden",
        transition: "opacity 0.5s ease-out, visibility 0.5s ease-out",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />
    </div>
  );
}
