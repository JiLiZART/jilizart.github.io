// Tech stack data
export type TechCategory = "lang" | "build" | "infra" | "ai";
export interface TechItem {
  name: string;
  slug: string;
  bg: string;
  fg: string;
  group: TechCategory;
}

export const TECH: TechItem[] = [
  { name: "JavaScript", slug: "javascript", bg: "#F7DF1E", fg: "#000", group: "lang" },
  { name: "TypeScript", slug: "typescript", bg: "#3178C6", fg: "#000", group: "lang" },
  { name: "React",      slug: "react",      bg: "#61DAFB", fg: "#000", group: "lang" },
  { name: "Next",       slug: "nextdotjs",  bg: "#000000", fg: "#fff", group: "lang" },
  { name: "Redux",      slug: "redux",      bg: "#764ABC", fg: "#fff", group: "lang" },
  { name: "Vue",        slug: "vuedotjs",   bg: "#4FC08D", fg: "#000", group: "lang" },
  { name: "Nuxt",       slug: "nuxt",  bg: "#00DC82", fg: "#000", group: "lang" },
  { name: "Svelte",     slug: "svelte",     bg: "#FF3E00", fg: "#000", group: "lang" },
  { name: "Node",       slug: "nodedotjs",  bg: "#5FA04E", fg: "#000", group: "lang" },
  { name: "Bun",        slug: "bun",        bg: "#FBF0DF", fg: "#000", group: "lang" },
  { name: "Express",    slug: "express",    bg: "#000000", fg: "#fff", group: "lang" },
  { name: "Fastify",    slug: "fastify",    bg: "#000000", fg: "#fff", group: "lang" },
  { name: "GraphQL",    slug: "graphql",    bg: "#E10098", fg: "#000", group: "lang" },
  { name: "Astro",      slug: "astro",      bg: "#BC52EE", fg: "#000", group: "lang" },
  { name: "Rust",       slug: "rust",       bg: "#000000", fg: "#fff", group: "lang" },
  { name: "Tauri",      slug: "tauri",      bg: "#24C8D8", fg: "#000", group: "lang" },
  { name: "WebAssembly", slug: "webassembly", bg: "#654FF0", fg: "#fff", group: "lang" },
  { name: "TailwindCSS", slug: "tailwindcss", bg: "#06B6D4", fg: "#000", group: "build" },
  { name: "Styled",     slug: "styledcomponents", bg: "#DB7093", fg: "#000", group: "build" },
  { name: "Sass",       slug: "sass",       bg: "#CC6699", fg: "#000", group: "build" },
  { name: "Jest",       slug: "jest",       bg: "#C21325", fg: "#fff", group: "build" },
  { name: "Vitest",     slug: "vitest",     bg: "#6E9F18", fg: "#000", group: "build" },
  { name: "Testing Library", slug: "testinglibrary", bg: "#E33332", fg: "#000", group: "build" },
  { name: "Webpack",    slug: "webpack",    bg: "#8DD6F9", fg: "#000", group: "build" },
  { name: "Vite",       slug: "vite",       bg: "#646CFF", fg: "#000", group: "build" },
  { name: "PNPM",       slug: "pnpm",       bg: "#F69220", fg: "#000", group: "build" },
  { name: "NPM",        slug: "npm",        bg: "#CB3837", fg: "#fff", group: "build" },
  { name: "Yarn",       slug: "yarn",       bg: "#2C8EBB", fg: "#000", group: "build" },
  { name: "Git",        slug: "git",        bg: "#F05032", fg: "#000", group: "build" },
  { name: "Docker",     slug: "docker",     bg: "#2496ED", fg: "#000", group: "infra" },
  { name: "Nginx",      slug: "nginx",      bg: "#009639", fg: "#000", group: "infra" },
  { name: "GitLab CI",  slug: "gitlab",     bg: "#FC6D26", fg: "#000", group: "infra" },
  { name: "GitHub Actions", slug: "githubactions", bg: "#2088FF", fg: "#000", group: "infra" },
  { name: "Vercel",     slug: "vercel",     bg: "#000000", fg: "#fff", group: "infra" },
  { name: "GNU/Linux",  slug: "linux",      bg: "#000000", fg: "#fff", group: "infra" },
  { name: "Claude Code", slug: "claude",   bg: "#D97757", fg: "#000", group: "ai" },
  { name: "MCP",        slug: "modelcontextprotocol", bg: "#000000", fg: "#fff", group: "ai" },
  { name: "Agent Skills", slug: "anthropic", bg: "#191919", fg: "#fff", group: "ai" },
];

// Keys under "skills" in src/i18n/locales.
export const KEY_SKILLS = ["pragmatic", "tech", "performance", "mentorship", "architecture", "hiring"];
