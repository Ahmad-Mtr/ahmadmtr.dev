/* This is a modified version of `grid-beams` from Magic UI: https://magicui.design/docs/components/grid-beams */
"use client";

import { motion } from "motion/react";
import React, { HTMLAttributes, useMemo } from "react";
import { cn } from "@/lib/utils";

const generateRayConfig = (index: number, total: number) => {
  const progress = index / Math.max(total - 1, 1);
  const leftPercent = 2 + progress * 96;
  const rotation = 0 - progress * 56;
  const variation = (index * 0.618) % 1;

  return {
    left: `${leftPercent}%`,
    rotation,
    width: 40 + variation * 25,
    duration: 6 + variation * 5,
    delay: -variation * 10,
    swayDuration: 12 + variation * 9,
    swayDelay: -variation * 10,
    blur: 17 + variation * 9,
    strongSway: index % 2 === 0,
  };
};

interface GridBeamsProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  rayCount?: number;
  rayOpacity?: number;
  raySpeed?: number;
  rayLength?: string;
  backgroundColor?: string;
}

interface LightRayProps {
  left: string;
  rotation: number;
  width: number;
  delay: number;
  duration: number;
  swayDuration: number;
  swayDelay: number;
  blurAmount: number;
  isStrongerSway: boolean;
  opacity: number;
  speed: number;
  length: string;
}

const LightRay = React.memo<LightRayProps>(
  ({
    left,
    rotation,
    width,
    delay,
    duration,
    swayDuration,
    swayDelay,
    blurAmount,
    isStrongerSway,
    opacity,
    speed,
    length,
  }) => {
    return (
      <motion.div
        className="absolute pointer-events-none -top-[5%] left-[var(--ray-left)] w-[var(--ray-width)] h-[var(--ray-height)] origin-top mix-blend-screen bg-[linear-gradient(to_bottom,oklch(0.7883_0.1088_79.58_/_var(--ray-opacity)),oklch(0.7883_0.1088_79.58_/_0))] blur-[var(--ray-blur)] translate-x-[-50%] rotate-[var(--ray-rotation)]"
        style={
          {
            "--ray-left": left,
            "--ray-width": `${width}px`,
            "--ray-height": length,
            "--ray-opacity": opacity,
            "--ray-blur": `${blurAmount}px`,
            "--ray-rotation": `${rotation}deg`,
          } as React.CSSProperties
        }
        animate={{
          opacity: [0.3, 0.7, 0.3],
          transform: [
            `translateX(-50%) rotate(${rotation}deg)`,
            `translateX(-50%) rotate(${
              rotation + (isStrongerSway ? 1 : 0.5)
            }deg)`,
            `translateX(-50%) rotate(${rotation}deg)`,
          ],
        }}
        transition={{
          opacity: {
            duration: duration / speed,
            delay: delay / speed,
            repeat: Infinity,
            ease: "easeInOut",
          },
          transform: {
            duration: swayDuration / speed,
            delay: swayDelay / speed,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      />
    );
  }
);

LightRay.displayName = "LightRay";

export const BEAMS: React.FC<GridBeamsProps> = ({
  children,
  className,
  rayCount = 20, // 7
  rayOpacity = 0.35, // 0.6
  raySpeed = 1,
  rayLength = "50vh",
  backgroundColor = "#020412",
  ...props
}) => {
  const rayConfigs = useMemo(() => {
    return Array.from({ length: rayCount }, (_, i) =>
      generateRayConfig(i, rayCount)
    );
  }, [rayCount]);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-background bg-[radial-gradient(ellipse_at_10%_-10%,oklch(0.3921_0.0918_151.39),transparent_70%)]",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {rayConfigs.map((config, index) => (
          <LightRay
            key={index}
            left={config.left}
            rotation={config.rotation}
            width={config.width}
            delay={config.delay}
            duration={config.duration}
            swayDuration={config.swayDuration}
            swayDelay={config.swayDelay}
            blurAmount={config.blur}
            isStrongerSway={config.strongSway}
            opacity={rayOpacity}
            speed={raySpeed}
            length={rayLength}
          />
        ))}
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
};
