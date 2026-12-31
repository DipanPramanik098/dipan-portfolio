import { useState } from "react";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { formatScore, getEducationTimeline } from "../../data/education";

function SchoolMark({ entry }) {
  const [failed, setFailed] = useState(false);
  const Icon = entry.icon;

  return (
    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-primary/25 bg-card text-primary ring-4 ring-surface sm:size-12">
      {entry.logo && !failed ? (
        <img src={entry.logo} alt="" loading="lazy" className="size-full object-contain p-1"
          onError={() => setFailed(true)} />
      ) : <Icon size={22} />}
    </span>
  );
}

function EducationCard({ entry }) {
  const result = formatScore(entry.score);
  const school = [entry.institution, entry.university].filter(Boolean).join(" · ");
  const topics = entry.highlights ?? [];

  return (
    <article className="min-w-0 rounded-2xl border border-default bg-card p-5 transition-colors hover:border-primary/40 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-3">
        <div className="min-w-0">
          <h3 className="font-heading text-xl font-bold leading-tight text-heading sm:text-2xl">
            {entry.degree}
          </h3>
          {entry.specialization && (
            <p className="mt-1.5 font-medium text-primary">{entry.specialization}</p>
          )}
        </div>
        {result && (
          <span className="rounded-lg border border-secondary/25 bg-secondary/10 px-3 py-1.5 font-mono text-sm font-semibold text-heading">
            <span className="sr-only">Result </span>{result}
          </span>
        )}
      </div>

      {school && <p className="mt-4 font-medium text-body">{school}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
        {entry.location && (
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} aria-hidden="true" className="shrink-0" />
            {entry.location}
          </span>
        )}
        {/^https?:\/\//i.test(entry.website ?? "") && (
          <a href={entry.website} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded font-medium text-primary hover:underline focus-visible:outline-2">
            Institution website
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>

      {topics.length > 0 && (
        <details className="group mt-5 border-t border-default pt-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg text-sm font-medium text-body hover:text-primary focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
            <span>Key subjects <span className="ml-1 font-mono text-primary">({topics.length})</span></span>
            <ChevronDown size={18} aria-hidden="true" className="motion-safe:transition-transform group-open:rotate-180" />
          </summary>
          <ul className="mt-2 flex flex-wrap gap-2">
            {topics.map(topic => (
              <li key={topic} className="rounded-lg border border-default bg-surface px-3 py-2 text-sm text-body">
                {topic}
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}

export default function EducationTimeline() {
  const timeline = getEducationTimeline();
  return (
    <ol className="mx-auto max-w-5xl">
      {timeline.map((entry, index) => (
        <li key={entry.id} className="relative pb-6 last:pb-0 sm:pb-8">
          {index < timeline.length - 1 && (
            <span aria-hidden="true" className="absolute -bottom-5 left-5 top-5 w-px bg-linear-to-b from-primary/60 to-secondary/40 sm:left-6 md:left-44" />
          )}
          <Reveal>
            <div className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-3 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-x-5 md:grid-cols-[8rem_3rem_minmax(0,1fr)] md:items-start md:gap-x-6">
              <p className="col-start-2 row-start-1 font-mono text-sm font-semibold text-primary md:col-start-1 md:pt-6 md:text-right">
                <time dateTime={String(entry.startYear)}>{entry.startYear}</time>
                {" – "}
                {entry.endYear ? <time dateTime={String(entry.endYear)}>{entry.endYear}</time> : "Present"}
              </p>
              <div className="col-start-1 row-start-1 md:col-start-2 md:mt-3">
                <SchoolMark entry={entry} />
              </div>
              <div className="col-start-2 min-w-0 md:col-start-3 md:row-start-1">
                <EducationCard entry={entry} />
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
