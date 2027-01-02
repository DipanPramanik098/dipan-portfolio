import { portraitSizes, portraitSources } from "../src/data/portrait.js";
import { personal } from "../src/data/personal.js";
import { socialLinks } from "../src/data/socialLinks.js";
import { getActiveProfiles, getProfileUrl } from "../src/data/codingProfiles.js";

// Vercel supplies a hostname. An explicit HTTPS origin can override it for a custom domain.
export function siteOrigin(env) {
  const production = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const raw = env.SITE_URL?.trim() || (production ? "https://" + production : "");
  if (!raw) return "";
  const url = new URL(raw);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash ||
      url.username || url.password || ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))
    throw new Error("SITE_URL must be a public HTTPS origin without a path, query or hash.");
  return url.origin;
}

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function metadata(env, building) {
  const origin = siteOrigin(env);
  const indexable = Boolean(building && origin && (!env.VERCEL_ENV || env.VERCEL_ENV === "production"));
  const home = origin ? origin + "/" : undefined;
  const name = personal.firstName + " " + personal.lastName;
  const title = name + " | " + personal.title;
  const description = "Explore " + name + "’s full-stack projects, Java problem solving, machine learning work, and coding activity. View his resume or get in touch.";
  const links = [...socialLinks.map(s => s.url), ...getActiveProfiles().map(p => getProfileUrl(p.id))];
  const website = indexable ? {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": home + "#website",
    name,
    url: home,
  } : null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: title, description, url: home,
    isPartOf: website ? { "@id": website["@id"] } : undefined,
    mainEntity: {
      "@type": "Person", name, url: home, jobTitle: personal.title,
      image: home ? new URL(personal.profileImage, home).href : undefined,
      sameAs: [...new Set(links.filter(link => /^https:\/\//.test(link)))],
    },
  };
  const head = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<meta name="author" content="${escapeHtml(name)}">`,
    `<meta name="robots" content="${indexable ? "index,follow,max-image-preview:large" : "noindex,follow"}">`,
    `<meta property="og:type" content="profile">`,
    `<meta property="og:site_name" content="${escapeHtml(name)}">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`,
  ];
  if (website) {
    head.push(`<script type="application/ld+json">${JSON.stringify(website).replaceAll("<", "\\u003c")}</script>`);
  }
  const sources = portraitSources(personal.profileImage);
  if (sources) {
    head.push(`<link rel="preload" as="image" imagesrcset="${sources}" imagesizes="${portraitSizes}" fetchpriority="high">`);
  }
  if (home) {
    const preview = origin + "/images/share.jpg";
    head.push(
      `<link rel="canonical" href="${home}">`,
      `<meta property="og:url" content="${home}">`,
      `<meta property="og:image" content="${preview}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${escapeHtml(title)}">`,
      `<meta name="twitter:image" content="${preview}">`,
      `<meta name="twitter:image:alt" content="${escapeHtml(title)}">`,
    );
  }
  // The portfolio uses hash links. Only the document itself belongs in the sitemap.
  const robots = "User-agent: *\nAllow: /\nDisallow: /api/\n" +
    (indexable ? "Sitemap: " + home + "sitemap.xml\n" : "");
  const sitemap = indexable ? `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${home}</loc></url>
</urlset>
` : null;
  return { head: head.join("\n    "), robots, sitemap };
}

export function portfolioSeo(env) {
  let data;
  return {
    name: "portfolio-seo",
    configResolved(config) {
      data = metadata(env, config.command === "build");
      if (env.VERCEL_ENV === "production" && !data.sitemap)
        throw new Error("Set SITE_URL or enable Vercel system environment variables before deploying.");
    },
    transformIndexHtml(html) {
      return html.replace("<!-- portfolio:seo -->", () => data.head);
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "robots.txt", source: data.robots });
      if (data.sitemap) this.emitFile({ type: "asset", fileName: "sitemap.xml", source: data.sitemap });
    },
  };
}
