# Dipan Pramanik · Developer portfolio

A React portfolio for my web development projects, coding activity, education and study notes. Built with Vite, Tailwind CSS and Motion. The site uses hash links such as `/#projects` so visitors can share individual sections.

## Run locally

Use Node.js 24 and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. The development and preview servers include the coding endpoint.

## Update content

| Content | Source |
| --- | --- |
| Bio, profile photo and introduction | `src/data/personal.js` |
| Profile links and coding handles | `src/data/socialLinks.js`, `src/data/codingProfiles.js` |
| Skill categories and PDF chapters | `src/data/skills.js`, `src/data/notes.js` |
| Project cards and galleries | `src/data/projects.js` |
| Education, experience and achievements | `src/data/education.js`, `src/data/experience.js`, `src/data/achievements.js` |
| Contact delivery | `src/data/contact.js` |

Keep IDs stable. Put public assets under `public/` and reference them from the site root. For example, save a thumbnail at `public/projects/algoadda/home.webp` and set its thumbnail field to `/projects/algoadda/home.webp`. Set `links.live` to the deployed project URL when available. Review the résumé in `public/resume/` and the sharing image in `public/images/share.jpg` before publishing.

The Formspree form ID is public. Forks should replace it with their own ID or leave it blank for email drafts. Keep credentials out of client code and version control. The coding function uses public GitHub data and an unofficial LeetCode integration. Rate limits or provider changes can affect the dashboard.

## Verify a release

```sh
npm run check
npm run preview
```

The check runs ESLint, content validation, local link and asset checks, Node tests and a production build. Tests use simulated responses. For optional network checks run `npm run links -- --online`. Manually verify any flagged profiles because some sites reject HEAD requests.

In preview, try keyboard navigation, both themes, mobile menu dismissal, searching for Java, expanding and collapsing skills, project details, résumé download and a missing route. Verify contact delivery separately with your own inbox.

## Deploy

Import the repository into Vercel as a Vite project with the repository root as the project root. Build with `npm run build` and serve `dist`. Keep `api/coding.js` and `server/coding.js` in the repository for the server-side dashboard. A static-only upload of dist omits the API.

Set the production build variable `SITE_URL` to the final HTTPS origin without a path, or use the automatically supplied `VERCEL_PROJECT_PRODUCTION_URL`. Rebuild after changing domains. Preview deployments and local builds without an origin intentionally omit the sitemap. Check the production canonical URL, robots.txt, sitemap.xml, social preview and HTTP 404 response on the live domain. Avoid a catch-all rewrite to index.html.
