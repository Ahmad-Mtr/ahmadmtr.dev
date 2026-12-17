// What search engines, link previews and language models are told about the site. The routes
// read their <head> from here, and scripts/seo.tsx builds the sitemap, llms.txt and the link
// preview pictures (public/og/) from the same list, so they can't drift apart.

export const site = {
  url: "https://ahmadmtr.dev",
  name: "AhmadMtr.dev",
  author: "Ahmad Mahmoud",
  /** How the site is described when a page has no description of its own. */
  description:
    "Ahmad Mahmoud is a full-stack developer specialized in frontend and AI integrations, crafting user-centric experiences for web, mobile and UI.",
  locale: "en_US",
  themeColor: "#121111",
  socials: [
    "https://github.com/Ahmad-Mtr",
    "https://bsky.app/profile/ahmadmtr.dev",
    "https://www.xing.com/profile/Ahmad_Mahmoud060108",
  ],
} as const;

export type Page = {
  path: string;
  /** Shown in the tab and in search results. The site name is added after it. */
  title: string;
  description: string;
  /** The big line on the link preview picture. */
  heading: string;
  /** Left out of the sitemap and llms.txt, and search engines are asked not to index it. */
  hidden?: boolean;
};

export const pages = {
  home: {
    path: "/",
    title: "Ahmad Mahmoud, Full-Stack Developer",
    description: site.description,
    heading: "Crafting user-centric experiences for Web, Mobile, and UI",
  },
  resume: {
    path: "/resume",
    title: "Resume",
    description:
      "Resume of Ahmad Mahmoud, a full-stack developer specialized in frontend and AI integrations: experience, skills, projects and education.",
    heading: "Resume",
  },
  contact: {
    path: "/contact",
    title: "Contact",
    description:
      "Get in touch with Ahmad Mahmoud about a project, an idea to build together, or a role.",
    heading: "Let's draw a constellation",
  },
  work: {
    path: "/work",
    title: "Work",
    description: "Work by Ahmad Mahmoud.",
    heading: "Work",
    hidden: true,
  },
  showcase: {
    path: "/showcase",
    title: "Showcase",
    description: "Components built for AhmadMtr.dev.",
    heading: "Showcase",
    hidden: true,
  },
} satisfies Record<string, Page>;

export type PageKey = keyof typeof pages;

export const absolute = (path: string) => new URL(path, site.url).href;

/** The link preview picture of a page, made by scripts/seo.tsx. */
export const ogImage = (key: PageKey) => ({
  url: absolute(`/og/${key}.png`),
  width: 1200,
  height: 630,
});

/** Everything a route puts in <head>: title, description, canonical link and link previews. */
export function seo(key: PageKey) {
  const page: Page = pages[key];
  const title = `${page.title} | ${site.name}`;
  const url = absolute(page.path);
  const image = ogImage(key);
  const alt = `${page.heading}, ${site.name}`;
  return {
    meta: [
      { title },
      { name: "description", content: page.description },
      ...(page.hidden ? [{ name: "robots", content: "noindex" }] : []),
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.name },
      { property: "og:locale", content: site.locale },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: page.description },
      { property: "og:image", content: image.url },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: String(image.width) },
      { property: "og:image:height", content: String(image.height) },
      { property: "og:image:alt", content: alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: page.description },
      { name: "twitter:image", content: image.url },
      { name: "twitter:image:alt", content: alt },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Who the site is about, for search engines: https://schema.org/Person. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      author: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.author,
      url: site.url,
      jobTitle: "Full-Stack Developer",
      email: "mailto:contact@ahmadmtr.dev",
      sameAs: site.socials,
    },
  ],
};
