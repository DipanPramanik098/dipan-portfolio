import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { personal } from "../src/data/personal.js";
import { getActiveProfiles, getProfileUrl } from "../src/data/codingProfiles.js";
import { achievements } from "../src/data/achievements.js";
import { experiences } from "../src/data/experience.js";
import { education } from "../src/data/education.js";
import { socialLinks } from "../src/data/socialLinks.js";
import { projects } from "../src/data/projects.js";

const links = new Set([
  "/404.html", "/favicon.svg", "/images/share.jpg", personal.profileImage, personal.resume,
  personal.introVideo?.url, personal.introVideo?.thumbnail,
  ...getActiveProfiles().map(p => getProfileUrl(p.id)),
  ...achievements.flatMap(a => [a.image, a.credentialUrl]),
  ...experiences.flatMap(e => [e.logo, e.website, e.certificate]),
  ...education.flatMap(e => [e.logo, e.website]),
  ...socialLinks.map(s => s.url),
  ...projects.flatMap(p => Object.values(p.links)),
].filter(Boolean));

const external = [];
for (const link of links) {
  if (/^\/(?!\/)/.test(link)) {
    const file = resolve("public", link.slice(1));
    if (existsSync(file) && statSync(file).isFile()) continue;
  } else {
    try {
      const url = new URL(link);
      if (["https:", "http:"].includes(url.protocol)) {
        external.push(url);
        continue;
      }
    } catch { /* Report malformed entries below. */ }
  }
  console.error("Missing file or invalid URL", link);
  process.exitCode = 1;
}
console.log(links.size, "configured links and assets checked locally.");

// External sites can block automated checks. HTTP errors require manual review.
if (process.argv.includes("--online")) {
  await Promise.all(external.map(async url => {
    try {
      const response = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(10000) });
      console.log(response.ok ? "OK" : "Review", response.status, url.hostname + url.pathname);
    } catch {
      console.log("Unconfirmed", url.hostname + url.pathname);
    }
  }));
}
