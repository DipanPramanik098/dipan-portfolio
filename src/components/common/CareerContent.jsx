import { useState } from "react";
import { ArrowUpRight, Award, BriefcaseBusiness, ChevronDown, Star } from "lucide-react";
import { getExperienceTimeline } from "../../data/experience";
import { achievements, getAchievementCategories } from "../../data/achievements";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TechStack from "../projects/TechStack";

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "short", year: "numeric", timeZone: "UTC",
});

function month(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? monthFormat.format(date) : "";
}

function Resource({ href, children }) {
  const url = href?.trim();
  if (!url || !/^(https?:\/\/[^/\s]|\/(?![/\\])[^\s])/.test(url)) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-semibold text-primary hover:underline focus-visible:outline-2">
      {children}<ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function Mark({ src, icon: Icon }) {
  const [broken, setBroken] = useState(false);
  return (
    <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-2xl border border-primary/20 bg-primary/10 text-primary">
      {src && !broken
        ? <img src={src} alt="" loading="lazy" className="size-full object-contain" onError={() => setBroken(true)} />
        : <Icon size={25} />}
    </span>
  );
}

function WorkCard({ job }) {
  const period = [month(job.startDate), job.endDate === null ? "Present" : month(job.endDate)]
    .filter(Boolean).join(" – ");
  const groups = [
    ["Responsibilities", job.responsibilities],
    ["Highlights", job.achievements],
  ].filter(([, items]) => items?.length);

  return (
    <article className="min-w-0 rounded-3xl border border-default bg-card p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-sm font-medium text-primary">{period}</p>
        {job.type && <span className="rounded-full bg-secondary/10 px-3 py-1 text-sm text-heading">{job.type}</span>}
      </div>
      <h3 className="mt-3 font-heading text-2xl font-bold text-heading">{job.role}</h3>
      <p className="mt-1 font-medium text-body">{job.company}</p>
      <p className="mt-1 text-sm text-muted">{[job.location, job.workMode].filter(Boolean).join(" · ")}</p>
      {job.description && <p className="mt-4 leading-7 text-body">{job.description}</p>}
      {job.techStack?.length > 0 && <div className="mt-5"><TechStack technologies={job.techStack} /></div>}
      {groups.length > 0 && (
        <details className="group mt-5 border-t border-default pt-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-lg text-sm font-semibold text-primary focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
            Role details
            <ChevronDown size={18} aria-hidden="true" className="motion-safe:transition-transform group-open:rotate-180" />
          </summary>
          {groups.map(([title, items]) => (
            <div key={title} className="mt-4">
              <h4 className="font-semibold text-heading">{title}</h4>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-body marker:text-secondary">
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </details>
      )}
      <div className="flex flex-wrap gap-x-5 empty:hidden">
        <Resource href={job.website}>Company website</Resource>
        <Resource href={job.certificate}>View credential</Resource>
      </div>
    </article>
  );
}

function Experience() {
  return (
    <>
      <SectionHeading number="06" label="Experience" title="Work" highlight="Experience" />
      <ol className="mx-auto max-w-4xl">
        {getExperienceTimeline().map(job => (
          <li key={job.id} className="relative pb-6 last:pb-0 max-sm:before:hidden [&:not(:last-child)]:before:absolute [&:not(:last-child)]:before:inset-y-8 [&:not(:last-child)]:before:left-6 [&:not(:last-child)]:before:w-px [&:not(:last-child)]:before:bg-primary/40">
            <Reveal className="relative grid items-start gap-3 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-6">
              <Mark src={job.logo} icon={BriefcaseBusiness} />
              <WorkCard job={job} />
            </Reveal>
          </li>
        ))}
      </ol>
    </>
  );
}

function AwardCard({ item }) {
  return (
    <article className="relative isolate h-full overflow-hidden rounded-3xl border border-default bg-card p-6 transition-colors hover:border-primary/50 sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 -z-10 size-56 rounded-full bg-linear-to-bl from-primary/20 to-transparent blur-2xl" />
      <div className="flex items-center justify-between gap-3">
        <Mark icon={item.icon ?? Award} />
        <div className="flex items-center gap-3 font-mono text-sm text-muted">
          {item.featured && <span className="inline-flex items-center gap-1.5 text-xs text-primary">
            <Star size={14} fill="currentColor" aria-hidden="true" /> Featured
          </span>}
          {item.year && <time dateTime={String(item.year)}>{item.year}</time>}
        </div>
      </div>
      <p className="mt-6 font-mono text-xs uppercase tracking-wider text-secondary">
        {[item.organization, item.category].filter(Boolean).join(" · ")}
      </p>
      <h3 className="mt-2 font-heading text-2xl font-bold text-heading">{item.title}</h3>
      {item.description && <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>}
      <div className="mt-4 flex flex-wrap gap-x-5 border-t border-default pt-2 empty:hidden">
        <Resource href={item.credentialUrl}>Verify credential</Resource>
        <Resource href={item.image}>View image</Resource>
      </div>
    </article>
  );
}

function Achievements({ number }) {
  const [category, setCategory] = useState("All");
  const categories = getAchievementCategories();
  const visible = achievements.filter(item => category === "All" || item.category === category)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.year - a.year);

  return (
    <>
      <SectionHeading number={number} label="Recognition" title="My" highlight="Achievements" />
      {categories.length > 2 && (
        <div role="group" aria-label="Achievement categories" className="mb-8 flex flex-wrap justify-center gap-3">
          {categories.map(name => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}
              className="min-h-11 cursor-pointer rounded-xl border border-default px-4 text-sm text-body aria-pressed:border-primary/50 aria-pressed:bg-primary/10 aria-pressed:text-primary">
              {name}
            </button>
          ))}
        </div>
      )}
      <ul className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {visible.map((item, index) => (
          <li key={item.id} className="min-w-0">
            <Reveal className="h-full" delay={index % 2 * 0.08}><AwardCard item={item} /></Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function CareerContent({ type, number }) {
  return type === "experience" ? <Experience /> : <Achievements number={number} />;
}
