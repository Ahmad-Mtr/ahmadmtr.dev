import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import SkillsStory from "./SkillsStory";
import { Button } from "./ui/button";
import { Dither } from "./ui/dither";
import type { Job, ResumeEntry } from "@/data/resume";
import { useGlowStore } from "@/stores/glow";
import { education, experience, profile, projects } from "@/data/resume";
import { cn } from "@/lib/utils";

const Section = ({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="border-b border-foreground/10 scroll-mt-(--header)"
  >
    {children}
  </section>
);

const SectionHeading = ({ id, children }: { id: string; children: string }) => (
  <h2
    id={`${id}-heading`}
    className="flex h-14 items-center border-b border-foreground/10 px-4 text-2xl font-bold tracking-tight md:px-8"
  >
    <span className="t-stagger-line">{children}</span>
  </h2>
);

const Points = ({ points }: { points: Array<string> }) => (
  <ul className="flex list-disc flex-col gap-1.5 pl-4 text-sm leading-relaxed text-foreground/80 marker:text-foreground/30">
    {points.map((point) => (
      <li key={point} className="pl-1 text-pretty">
        {point}
      </li>
    ))}
  </ul>
);

const Badges = ({ label, items }: { label: string; items: Array<string> }) => (
  <ul
    aria-label={label}
    className="mt-auto flex flex-wrap gap-1.5 pt-1 text-xs text-temerald-300"
  >
    {items.map((item) => (
      <li key={item} className="bg-temerald-400/10 px-2 py-1">
        {item}
      </li>
    ))}
  </ul>
);

const OutLink = ({
  className,
  children,
  ...props
}: React.ComponentProps<"a">) => (
  <a
    target="_blank"
    rel="noopener"
    className={cn(
      "group/link rounded-sm underline decoration-transparent underline-offset-4 transition-colors duration-(--duration-quick) ease-out hover:decoration-current focus-visible:decoration-current",
      className,
    )}
    {...props}
  >
    {children}
    <ArrowUpRight
      aria-hidden="true"
      className="ml-0.5 inline-block size-[1em] transition-transform duration-(--duration-fast) ease-(--ease-smooth-out) group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none"
    />
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const parseMonth = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return { year, name: monthNames[month - 1], index: year * 12 + month - 1 };
};

/** The dates, then one square for each month. Months still to come are dim. */
const Timeline = ({ job }: { job: Job }) => {
  const from = parseMonth(job.from);
  const to = parseMonth(job.to);
  const now = new Date();
  const thisMonth = now.getFullYear() * 12 + now.getMonth();

  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
      <span>
        {from.year === to.year ? from.name : `${from.name} ${from.year}`} –{" "}
        {to.name} {to.year}
      </span>
      <span aria-hidden="true" className="flex gap-[3px]">
        {Array.from({ length: to.index - from.index + 1 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "size-2 bg-geebung-300",
              from.index + i > thisMonth && "bg-geebung-300/25",
            )}
          />
        ))}
      </span>
      {job.details && <span>{job.details}</span>}
    </p>
  );
};

/** Shows the item's picture or color in the glow while it's hovered or has focus. */
const useGlowHover = (
  key: string,
  { image, color }: { image?: string; color?: string },
) => {
  const show = useGlowStore((state) => state.show);
  const hide = useGlowStore((state) => state.hide);
  if (!image && !color) return {};
  const on = () =>
    show(key, {
      image,
      color: color ?? (image ? "var(--foreground)" : undefined),
    });
  const off = () => hide(key);
  return { onPointerEnter: on, onPointerLeave: off, onFocus: on, onBlur: off };
};

// The idle colors, from the dimmest dots to the brightest, and the color of the light around them.
const IDLE_COLORS = [
  "var(--color-temerald-600)",
  "var(--color-temerald-300)",
  "var(--color-geebung-100)",
];
const IDLE_GLOW = "var(--color-temerald-400)";

/** The dotted logo above the name, or the picture of the item being hovered. */
const ResumeGlow = () => {
  const highlight = useGlowStore((state) => state.current?.highlight);
  const image = highlight?.image ?? "/logo-dither.svg";
  const color = highlight?.color;
  return (
    // A new picture remounts it, so it fades in instead of jumping.
    <Dither
      key={image}
      src={image}
      // One color becomes a range: darker for the faint glow, lighter for the shape.
      colors={
        color
          ? [
              `color-mix(in oklab, ${color} 45%, black)`,
              color,
              `color-mix(in oklab, ${color} 80%, white)`,
            ]
          : IDLE_COLORS
      }
      dotSize={3}
      intensity={1.1}
      interactive
      // The dots give off a little light of their own color.
      style={{ color: color ?? IDLE_GLOW }}
      className="[filter:drop-shadow(0_0_3px_currentColor)]"
    />
  );
};

const JobEntry = ({ job }: { job: Job }) => {
  const glow = useGlowHover(`${job.role} ${job.company}`, job);
  return (
    <li
      {...glow}
      className="group border-foreground/10 px-4 py-8 not-last:border-b md:px-8 lg:py-10"
    >
      {/* The fading is in here, so that the lines of the grid don't fade too. */}
      <div className="flex max-w-3xl flex-col gap-3 transition-opacity duration-(--duration-fast) ease-out lg:group-hover/jobs:opacity-50 lg:group-hover:opacity-100!">
        <h3 className="text-lg leading-snug font-medium text-balance lg:text-xl">
          {job.role}{" "}
          {job.company &&
            (job.href ? (
              <OutLink href={job.href} className="text-primary">
                @{job.company}
              </OutLink>
            ) : (
              <span className="text-muted-foreground">@{job.company}</span>
            ))}
        </h3>
        <Timeline job={job} />
        <Points points={job.points} />
        {job.links && (
          <ul
            aria-label="Links"
            className="flex flex-wrap gap-x-5 gap-y-1 text-sm"
          >
            {job.links.map((link) => (
              <li key={link.href}>
                <OutLink href={link.href}>{link.label}</OutLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
};

const Entry = ({ entry }: { entry: ResumeEntry }) => {
  const link = useRef<HTMLAnchorElement>(null);
  const hadSelection = useRef(false);
  const name = entry.context
    ? `${entry.title}\u00a0· ${entry.context}`
    : entry.title;
  const glow = useGlowHover(entry.title, entry);

  return (
    <li
      {...glow}
      // The whole card opens the link. An overlay would do that too, but then the text couldn't be
      // selected, and people copy from a resume.
      onMouseDown={() => {
        hadSelection.current = !window.getSelection()?.isCollapsed;
      }}
      onClick={(e) => {
        if (hadSelection.current || !window.getSelection()?.isCollapsed) return;
        if (!(e.target as Element).closest("a")) link.current?.click();
      }}
      data-cursor={entry.href ? "pointer" : undefined}
      className={cn(
        "group -mb-px border-b border-foreground/10 px-4 py-8 transition-colors duration-(--duration-quick) md:px-8 xl:odd:border-r",
        entry.href && "lg:cursor-(--cursor-pointer) lg:hover:bg-foreground/4",
      )}
    >
      <div className="flex h-full flex-col gap-3 transition-opacity duration-(--duration-fast) ease-out lg:group-hover/list:opacity-50 lg:group-hover:opacity-100!">
        <p className="font-mono text-xs text-muted-foreground">{entry.dates}</p>
        <div>
          <h3 className="leading-6 font-medium text-balance">
            {entry.href ? (
              <a
                ref={link}
                href={entry.href}
                target="_blank"
                rel="noopener"
                className="group/link rounded-sm transition-colors duration-(--duration-quick) group-hover:text-primary hover:text-primary"
              >
                {name}
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-1 inline-block size-4 transition-transform duration-(--duration-fast) ease-(--ease-smooth-out) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5 motion-reduce:transition-none"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              name
            )}
          </h3>
          {entry.details && (
            <p className="text-sm text-muted-foreground">{entry.details}</p>
          )}
        </div>
        {entry.points && <Points points={entry.points} />}
        {entry.stack && <Badges label="Stack" items={entry.stack} />}
      </div>
    </li>
  );
};

const Entries = ({ entries }: { entries: Array<ResumeEntry> }) => (
  // Clipped, so the line below the last row doesn't double the one that closes the section.
  <ul className="group/list grid overflow-y-clip xl:grid-cols-2">
    {entries.map((entry) => (
      <Entry key={entry.title} entry={entry} />
    ))}
  </ul>
);

const Resume = () => (
  <div className="lg:flex">
    {/* On desktop it sits at the bottom of the window, and stays there unless the window is too
        short to show all of it. The space above it has a glow for now. */}
    <header className="flex flex-col pt-(--header) lg:w-2/5 lg:min-h-screen lg:justify-end lg:self-start lg:[@media(min-height:35rem)]:sticky lg:[@media(min-height:35rem)]:top-0">
      <div className="t-stagger-line relative hidden flex-1 border-t border-foreground/10 lg:block">
        <ResumeGlow />
      </div>
      <div className="flex flex-col gap-4 border-foreground/10 px-4 pt-12 pb-8 md:px-8 lg:border-t lg:pt-8">
        <h1 className="t-stagger-line text-4xl font-semibold tracking-tight xl:text-5xl">
          {profile.name}
        </h1>
        <p className="t-stagger-line max-w-sm text-pretty text-foreground/80 [--i:1]">
          {profile.summary}
        </p>
      </div>

      <div className="border-y border-foreground/10 px-4 py-6 md:px-8 lg:border-b-0">
        <div className="t-stagger-line flex flex-wrap items-center justify-between gap-x-6 gap-y-4 [--i:2]">
          <div className="inline-flex gap-2">
            <Button asChild variant="cta" size="cta">
              <a href="/contact">Get in Touch</a>
            </Button>
            <Button asChild variant="secondary" size="cta">
              <a href="/resume.pdf" target="_blank" rel="noopener">
                View PDF
                <ArrowUpRight aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="text-sm text-primary underline decoration-transparent underline-offset-4 transition-colors duration-(--duration-quick) ease-out hover:decoration-current focus-visible:decoration-current"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </header>

    {/* Darker than the page, so the content reads as one panel. The margin on the right is the
        column that the social links are in. Its line starts below the header, or it would run
        through the nav. */}
    <div className="relative isolate border-foreground/10 pb-24 after:absolute after:top-(--header) after:right-0 after:bottom-0 after:hidden after:border-r after:border-foreground/10 lg:mr-10 lg:min-w-0 lg:bg-black/30 lg:flex-1 lg:border-l lg:pt-(--header) lg:after:block">
      <Section id="experience">
        <SectionHeading id="experience">Experience</SectionHeading>
        <ul className="group/jobs">
          {experience.map((job) => (
            <JobEntry key={`${job.role} ${job.company}`} job={job} />
          ))}
        </ul>
      </Section>
      <Section id="skills">
        <SectionHeading id="skills">Skills</SectionHeading>
        <SkillsStory />
      </Section>
      <Section id="projects">
        <SectionHeading id="projects">Projects</SectionHeading>
        <Entries entries={projects} />
      </Section>
      <Section id="education">
        <SectionHeading id="education">Education</SectionHeading>
        <Entries entries={education} />
      </Section>
    </div>
  </div>
);

export default Resume;
