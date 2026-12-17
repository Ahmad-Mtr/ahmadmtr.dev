import { TextReveal } from "./ui/text-reveal";
import { tools } from "@/data/tools";
import { cn } from "@/lib/utils";

// A name in [brackets] becomes a link with its logo. It has to be in data/tools.ts.
const story = [
  "I started in design. Every project still begins as notes in [Obsidian] and usually takes shape in [Figma] before coding.",
  "Then I build it in [TypeScript] with [Tailwind] and [shadcn/ui]: [TanStack Start] for web apps, [Next.js] when required, [Astro] for landing pages, [Expo] for mobile, and always [Zustand] for state.",
  "[Motion] and [GSAP] to move things around.",
  "[Bun], of course, with [PostgreSQL], [Docker], [Strapi] and [Resend]. [Azure DevOps] and [Jira] are familiar too.",
  "I work with [Claude Code], [Codex] or any other LLM, and build my own [MCP] servers.",
  "For fun, I design in [Figma] and [Blender], on [Linux].",
];

const Tool = ({ name }: { name: string }) => {
  const { logo, ratio, href } = tools[name];
  // In em. Wide logos are less tall, or they would look bigger than the others.
  const height = ratio > 1.4 ? 0.75 : 1.1;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-describedby="tool-link-note"
      className="rounded-sm font-semibold whitespace-nowrap underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-(--duration-quick) ease-out hover:text-primary hover:decoration-current"
    >
      <img
        src={`/logos/${logo}`}
        alt=""
        // Sized up front, so the text doesn't move when the logos load.
        style={{ height: `${height}em`, width: `${height * ratio}em` }}
        className={cn("mr-[0.22em] inline-block", ratio > 1.4 ? "align-[-0.02em]" : "align-[-0.2em]")}
      />
      {name}
    </a>
  );
};

/** Splits into words. A tool is one word, along with the punctuation after it. */
const toWords = (paragraph: string) =>
  (paragraph.match(/\[[^\]]+\]\S*|\S+/g) ?? []).map((word) => {
    const tool = /^\[(.+)\](.*)$/.exec(word);
    if (!tool) return word;
    return (
      <>
        <Tool name={tool[1]} />
        {tool[2]}
      </>
    );
  });

const paragraphs = story.map(toWords);

const SkillsStory = () => (
  <>
    <p id="tool-link-note" hidden>
      Opens in a new tab
    </p>
    <TextReveal
      paragraphs={paragraphs}
      className="[--pin-top:var(--header)]"
      textClassName="t-stagger-line flex max-w-208 flex-col gap-5 px-4 py-8 [--i:1] md:px-8 text-[1.375rem] leading-relaxed font-light text-foreground xl:text-[1.75rem] xl:leading-relaxed"
    />
  </>
);

export default SkillsStory;
