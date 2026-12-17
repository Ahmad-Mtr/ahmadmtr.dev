/// <reference types="node" />
// Builds the files that describe the site to search engines, link previews and language models,
// from src/lib/seo.ts and the resume data:
//   public/og/<page>.png   the link preview picture of each page, 1200 x 630
//   public/sitemap.xml     the pages search engines should index
//   public/llms.txt        the site in Markdown, for language models (https://llmstxt.org)
// It runs before every build (package.json). Run it alone with `bun run seo`.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import {
  education,
  experience,
  profile,
  projects,
} from "../src/data/resume.ts";
import { absolute, pages, site } from "../src/lib/seo.ts";
import type { Page, PageKey } from "../src/lib/seo.ts";

const root = join(import.meta.dirname, "..");
const out = (...path: Array<string>) => join(root, "public", ...path);
const entries = Object.entries(pages) as Array<[PageKey, Page]>;
const listed = entries.filter(([, page]) => !page.hidden);

// ---- Colors, from the theme in styles.css ----

/** oklch to a hex color, for the places CSS variables don't reach. */
const oklch = (l: number, c: number, h: number) => {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ];
  return linear.map((x) => {
    const v = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, v)) * 255);
  });
};
const hex = (rgb: Array<number>) =>
  `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
const mix = (a: Array<number>, b: Array<number>, t: number) =>
  a.map((v, i) => Math.round(v + (b[i] - v) * t));

const background = hex(oklch(0.1787, 0.0015, 56.52));
const foreground = hex(oklch(0.9014, 0.0299, 262.53));
const muted = hex(
  mix(oklch(0.9014, 0.0299, 262.53), oklch(0.1787, 0.0015, 56.52), 0.45),
);
const line = hex(
  mix(oklch(0.9014, 0.0299, 262.53), oklch(0.1787, 0.0015, 56.52), 0.9),
);
const emerald = oklch(0.8003, 0.1821, 151.71); // temerald-400
const dim = oklch(0.45, 0.11, 152); // a dark emerald, for the faint dots
const gold = oklch(0.94, 0.04, 85); // close to geebung-100

// ---- The dotted logo, like the one on the resume page ----

const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

/** A soft glow with the logo's triangle in it, drawn as ordered-dither dots. */
const ditherLogo = (width: number, height: number) => {
  const cell = 7;
  const cx = width / 2;
  const cy = height * 0.52;
  // The logo points down. The triangle's corners, with its center at (cx, cy).
  const r = height * 0.2;
  const corners = [-150, -30, 90].map((deg) => [
    cx + r * Math.cos((deg * Math.PI) / 180),
    cy + r * Math.sin((deg * Math.PI) / 180),
  ]);
  const inside = (x: number, y: number) =>
    corners.every(([ax, ay], i) => {
      const [bx, by] = corners[(i + 1) % 3];
      return (bx - ax) * (y - ay) - (by - ay) * (x - ax) >= 0;
    });
  const dots: Array<string> = [];
  for (let gy = 0; gy * cell < height; gy++) {
    for (let gx = 0; gx * cell < width; gx++) {
      const x = gx * cell + cell / 2;
      const y = gy * cell + cell / 2;
      const d = Math.hypot((x - cx) / width, (y - cy) / height);
      const glow = 0.85 * Math.exp(-((d / 0.34) ** 2));
      const value = inside(x, y) ? 1 : glow;
      const threshold = (BAYER[gy % 8][gx % 8] + 0.5) / 64;
      if (value <= threshold) continue;
      const color =
        value >= 1 ? gold : mix(dim, emerald, Math.min(1, value * 1.3));
      dots.push(
        `<rect x="${gx * cell + 1}" y="${gy * cell + 1}" width="${cell - 2}" height="${cell - 2}" fill="${hex(color)}"/>`,
      );
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${dots.join("")}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
};

// ---- Link preview pictures ----

const fontFile = (weight: number) =>
  readFileSync(
    join(
      root,
      `node_modules/@fontsource/mona-sans/files/mona-sans-latin-${weight}-normal.woff`,
    ),
  );
const fonts = [
  { name: "Mona Sans", data: fontFile(400), weight: 400 as const },
  { name: "Mona Sans", data: fontFile(600), weight: 600 as const },
];

const W = 1200;
const H = 630;
const ART = 460;
const art = ditherLogo(ART, H);

const Card = ({ page }: { page: Page }) => (
  <div
    style={{
      display: "flex",
      width: W,
      height: H,
      background,
      color: foreground,
      fontFamily: "Mona Sans",
    }}
  >
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        flex: 1,
        padding: "64px 64px 56px",
        borderRight: `1px solid ${line}`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 30,
          fontWeight: 600,
        }}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          style={{ transform: "rotate(60deg)" }}
        >
          <path
            fill={hex(emerald)}
            d="m12.866 3l9.526 16.5a1 1 0 0 1-.866 1.5H2.474a1 1 0 0 1-.866-1.5L11.134 3a1 1 0 0 1 1.732 0"
          />
        </svg>
        AhmadMtr
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: page.heading.length > 24 ? 60 : 84,
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
          }}
        >
          {page.heading}
        </div>
        <div
          style={{ fontSize: 27, lineHeight: 1.4, color: muted, maxWidth: 620 }}
        >
          {page.description}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 24, color: muted }}>
        {`ahmadmtr.dev${page.path === "/" ? "" : page.path}`}
      </div>
    </div>
    <img src={art} width={ART} height={H} />
  </div>
);

mkdirSync(out("og"), { recursive: true });
for (const [key, page] of entries) {
  const svg = await satori(<Card page={page} />, {
    width: W,
    height: H,
    fonts,
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: W } })
    .render()
    .asPng();
  writeFileSync(out("og", `${key}.png`), png);
}

// ---- Sitemap ----

writeFileSync(
  out("sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed.map(([, page]) => `  <url><loc>${absolute(page.path)}</loc></url>`).join("\n")}
</urlset>
`,
);

// ---- llms.txt ----

const month = (ym: string) =>
  new Date(`${ym}-01T00:00:00Z`).toLocaleString("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
const bullets = (points: Array<string> = []) =>
  points.map((point) => `  - ${point}`).join("\n");

const llms = `# ${site.author}

> ${profile.summary} This is the portfolio site of ${site.author}, ${site.name}.

Contact: ${profile.email}. Profiles: ${site.socials.join(", ")}.

## Pages

${listed.map(([, page]) => `- [${page.title}](${absolute(page.path)}): ${page.description}`).join("\n")}
- [Resume (PDF)](${absolute("/resume.pdf")}): The same resume as a PDF.

## Experience

${experience
  .map((job) => {
    const head = job.company ? `${job.role} at ${job.company}` : job.role;
    const meta = [`${month(job.from)} to ${month(job.to)}`, job.details]
      .filter(Boolean)
      .join(", ");
    const links = (job.links ?? []).map(
      (link) => `  - ${link.label}: ${link.href}`,
    );
    return [
      `- ${job.href ? `[${head}](${job.href})` : head} (${meta})`,
      bullets(job.points),
      ...links,
    ]
      .filter(Boolean)
      .join("\n");
  })
  .join("\n")}

## Projects

${projects
  .map((project) => {
    const head = project.href
      ? `[${project.title}](${project.href})`
      : project.title;
    const stack = project.stack?.length
      ? `\n  - Built with: ${project.stack.join(", ")}`
      : "";
    return `- ${head}: ${project.context ?? ""} (${project.dates})\n${bullets(project.points)}${stack}`;
  })
  .join("\n")}

## Education

${education
  .map((school) =>
    [
      `- ${school.title}: ${school.details ?? ""} (${school.dates})`,
      bullets(school.points),
    ]
      .filter(Boolean)
      .join("\n"),
  )
  .join("\n")}
`;

writeFileSync(out("llms.txt"), llms);

console.log(
  `seo: ${entries.length} link previews, a sitemap of ${listed.length} pages and llms.txt in public/`,
);
