import { useId } from "react";
import { cn } from "@/lib/utils";

// Where each star is, in % of the box, and its color from the theme. Between them they leave the
// bottom left free for the text.
const stars = [
  { field: "title", label: "Title", x: 8, y: 26, color: "var(--color-temerald-300)" },
  { field: "name", label: "Name", x: 37, y: 7, color: "var(--color-geebung-300)" },
  { field: "email", label: "Email", x: 64, y: 27, color: "var(--secondary-foreground)" },
  { field: "message", label: "Message", x: 86, y: 60, color: "var(--foreground)" },
];

// A north star: four long points, longer up and down, and four short ones between them. The
// curves start away from the middle, so it's rounder than a plain sparkle.
const SPARK =
  "M0-6Q1-1 3.9 0Q1 1 0 6Q-1 1-3.9 0Q-1-1 0-6Z" +
  "M2.7-2.7Q.4 0 2.7 2.7Q0 .4-2.7 2.7Q-.4 0-2.7-2.7Q0-.4 2.7-2.7Z";

type ConstellationProps = {
  /** Names of the form fields that are filled in. Each one lights its star. */
  filled: ReadonlyArray<string>;
  /** Lights everything and draws the lines between the stars. */
  complete: boolean;
  className?: string;
};

/** A star for each field of the contact form. Once the form is sent, they're joined up. */
const Constellation = ({ filled, complete, className }: ConstellationProps) => {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      data-complete={complete}
      className={cn("constellation pointer-events-none overflow-visible", className)}
    >
      <defs>
        {stars.map((star, i) => (
          <radialGradient key={star.field} id={`${id}-halo-${i}`}>
            <stop offset="0" style={{ stopColor: star.color, stopOpacity: 0.4 }} />
            <stop offset="1" style={{ stopColor: star.color, stopOpacity: 0 }} />
          </radialGradient>
        ))}
      </defs>

      {stars.map((star, i) => {
        const next = stars[(i + 1) % stars.length];
        return (
          <line
            key={star.field}
            x1={`${star.x}%`}
            y1={`${star.y}%`}
            x2={`${next.x}%`}
            y2={`${next.y}%`}
            pathLength={1}
            style={{ "--i": i } as React.CSSProperties}
            className="constellation-line stroke-foreground"
          />
        );
      })}

      {stars.map((star, i) => (
        // Its own svg, so that what's inside can be drawn around the middle of the star.
        <svg key={star.field} x={`${star.x}%`} y={`${star.y}%`} className="overflow-visible">
          <g data-lit={complete || filled.includes(star.field)} className="constellation-star">
            <circle r="14" fill={`url(#${id}-halo-${i})`} className="constellation-halo" />
            {/* Hides the ends of the lines inside the ring. */}
            <circle
              r="2"
              style={{ stroke: star.color }}
              className="constellation-ring fill-background"
            />
            <path d={SPARK} style={{ fill: star.color }} className="constellation-spark" />
            {/* The first one is centered above its star: on the right, the line would cross it. */}
            <text
              x={i === 0 ? 0 : 11}
              y={i === 0 ? -13 : -8}
              textAnchor={i === 0 ? "middle" : "start"}
              className="constellation-label fill-foreground font-mono text-xs"
            >
              {star.label}
            </text>
          </g>
        </svg>
      ))}
    </svg>
  );
};

export default Constellation;
