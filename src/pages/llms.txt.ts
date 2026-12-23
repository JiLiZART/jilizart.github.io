import type { APIRoute } from "astro";
import { t } from "@/helpers/t";
import { TECH, KEY_SKILLS, type TechCategory } from "@/data/tech";
import { SOCIALS } from "@/data/socials";

// Locale strings carry inline HTML; llms.txt is plain markdown.
const plain = (s: string) =>
  s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const tech = (g: TechCategory) => TECH.filter((x) => x.group === g).map((x) => x.name).join(", ");

const JOBS = { hodl: "HodlHodl", cube: "Cube", muse: "Muse Group", skyeng: "Skyeng", medialooks: "Medialooks" };

export const GET: APIRoute = ({ site }) =>
  new Response(`# ${t("site.name")} (jilizart)

> ${t("meta.defaultDescription")}

- Role: ${t("overview.role")}, ${new Date().getFullYear() - 2013} ${t("overview.yearsUnit")} ${t("overview.yearsCaption")}
- ${t("overview.specialityLabel")}: ${t("overview.specialityValue")}; ${KEY_SKILLS.map((k) => t(`skills.${k}`)).join(", ")}
- Availability: ${t("contact.body")}
- Contact: nk@artkost.dev, https://t.me/jilizart

## Skills

- ${t("overview.langLabel")}: ${tech("lang")}
- ${t("overview.buildLabel")}: ${tech("build")}
- ${t("overview.infraLabel")}: ${tech("infra")}
- ${t("overview.aiLabel")}: ${tech("ai")}. ${t("overview.aiDesc")}

## Experience

${Object.entries(JOBS).map(([k, name]) => `- ${name} (${t(`experience.${k}Meta`)}): ${t(`experience.${k}`)}`).join("\n")}

## Open source

- [BBob](https://github.com/JiLiZART/BBob): ${plain(t("crafts.bbobP1"))} ${plain(t("crafts.bbobP2"))}
- [ghost.js](https://github.com/w3gh/ghost.js): ${plain(t("crafts.bnetP1"))}
- [2FAu](https://2fau.app): ${plain(t("crafts.faP1"))}
- [oimg.app](https://oimg.app): ${plain(t("crafts.oimgP1"))}
- [gitmedit](https://github.com/JiLiZART/gitmedit): ${plain(t("crafts.gitmP1"))}

## Links

- [Site](${site})
${SOCIALS.filter((s) => s.href.startsWith("https")).map((s) => `- [${s.label}](${s.href})`).join("\n")}
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
