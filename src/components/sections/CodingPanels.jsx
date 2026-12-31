import { ArrowUpRight, RefreshCw } from "lucide-react";
import { getActiveProfiles, getProfileUrl } from "../../data/codingProfiles";



const number = n => Number.isFinite(n) ? n.toLocaleString("en-IN") : "—";
const date = time => new Date(time).toLocaleDateString("en-IN", {
  day: "numeric", month: "short", year: "numeric",
});

function ProfileLink({ profile }) {
  const Icon = profile.icon;
  return (
    <a href={getProfileUrl(profile.id)} target="_blank" rel="noopener noreferrer"
      className="flex min-w-0 items-center gap-3 rounded-xl text-heading hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-default bg-background">
        <Icon size={24} style={{ color: profile.color }} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-lg font-bold">{profile.name}</span>
        <span className="block truncate text-sm text-muted">@{profile.username.trim()}</span>
      </span>
      <ArrowUpRight aria-hidden="true" size={19} />
    </a>
  );
}

function Metrics({ items }) {
  return (
    <dl className="my-6 grid grid-cols-2 gap-3">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-2xl border border-default bg-surface p-4">
          <dt className="text-xs font-medium text-muted">{label}</dt>
          <dd className="mt-1 font-heading text-2xl font-bold tabular-nums text-heading">{number(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

function GitHubPanel({ data }) {
  return (
    <>
      <Metrics items={[
        ["Public repos", data.repositories], ["Stars received", data.stars],
        ["Followers", data.followers], ["Following", data.following],
      ]} />
      <h4 className="mb-3 font-semibold text-heading">Recent public activity</h4>
      {data.activity?.length ? (
        <ul className="divide-y divide-default">
          {data.activity.map(event => (
            <li key={event.id} className="flex flex-wrap items-center gap-2 py-3 text-sm">
              <span className="text-primary">{event.action}</span>
              <span className="min-w-0 break-all text-body">{event.repo}</span>
              <time className="ml-auto text-xs text-muted" dateTime={event.date}>{date(event.date)}</time>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-muted">{data.activity ? "No recent public events." : "Activity unavailable."}</p>}
    </>
  );
}

function RatingChart({ rows }) {
  const recent = rows.slice(-24);
  if (recent.length < 2) return null;
  const ratings = recent.map(row => row.rating);
  const min = Math.min(...ratings) - 5;
  const max = Math.max(...ratings) + 5;
  const points = recent.map((row, i) => [
    10 + i * 340 / (recent.length - 1),
    90 - 80 * (row.rating - min) / (max - min),
  ]);
  return (
    <figure className="my-4 rounded-2xl border border-default bg-surface p-4">
      <figcaption className="flex flex-wrap justify-between gap-2 text-xs text-muted">
        <span>Rating · last {recent.length} contests</span>
        <span>{ratings[0]} → {ratings.at(-1)}</span>
      </figcaption>
      <svg viewBox="0 0 360 100" className="mt-2 w-full text-primary" aria-hidden="true">
        {[10,50,90].map(y => <path key={y} d={`M10 ${y}h340`} stroke="currentColor" opacity=".16" />)}
        <polyline points={points.map(p => p.join(",")).join(" ")} stroke="currentColor"
          strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        {points.map(([x,y], i) => (
          <circle key={recent[i].time} cx={x} cy={y} r="3" fill="currentColor">
            <title>{recent[i].title} · {recent[i].rating}</title>
          </circle>
        ))}
      </svg>
    </figure>
  );
}

function LeetCodePanel({ data }) {
  const { counts, history } = data;
  return (
    <>
      <Metrics items={[
        ["Problems solved", counts.All], ["Contest rating", data.rating],
        ["Contests attended", data.attended], ["Global contest rank", data.contestRank],
      ]} />
      <div className="mb-6 space-y-3">
        {[["Easy","bg-emerald-500"],["Medium","bg-amber-500"],["Hard","bg-rose-500"]].map(([label,color]) => (
          <div key={label} className="grid grid-cols-[4rem_1fr_3rem] items-center gap-2 text-sm text-body">
            {label}
            <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-background">
              <div className={`h-full rounded-full ${color}`}
                style={{ width: counts.All ? ((counts[label] ?? 0) / counts.All * 100) + "%" : "0%" }} />
            </div>
            <span className="text-right tabular-nums">{number(counts[label])}</span>
          </div>
        ))}
      </div>
      {history?.length ? (
        <>
          <RatingChart rows={history} />
          <details>
            <summary className="cursor-pointer text-sm font-semibold text-primary">Contest history ({history.length})</summary>
            <ol className="mt-3 max-h-64 space-y-4 overflow-auto">
              {[...history].reverse().map(row => (
                <li key={row.time} className="text-sm text-heading">
                  {row.title}
                  <p className="text-xs leading-6 text-muted">
                    {date(row.time * 1000)} · Rank {number(row.rank)} · Rating {number(row.rating)}
                  </p>
                </li>
              ))}
            </ol>
          </details>
        </>
      ) : <p className="text-sm text-muted">{history ? "No rated contests yet." : "Contest history unavailable."}</p>}
    </>
  );
}

function Panel({ profile, result, retry }) {
  const { data, updatedAt, stale, failed } = result ?? {};
  const Content = profile.id === "github" ? GitHubPanel : LeetCodePanel;
  return (
    <article className="flex min-w-0 flex-col rounded-3xl border border-default bg-card p-5 sm:p-7">
      <h3><ProfileLink profile={profile} /></h3>
      {data ? <Content data={data} /> : !failed && (
        <div role="status" className="my-6 grid grid-cols-2 gap-3 motion-safe:animate-pulse">
          <span className="sr-only">Loading {profile.name} statistics</span>
          {[1,2,3,4].map(n => <div key={n} className="h-24 rounded-xl bg-surface" />)}
        </div>
      )}
      <div className="mt-auto pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-default pt-4 text-xs text-muted" role="status">
          {data ? (
            <span>{stale ? "Saved data" : "Updated"} · {new Date(updatedAt).toLocaleString("en-IN")}</span>
          ) : failed ? <span>Statistics unavailable. The profile link still works.</span> : null}
          {(failed || stale) && (
            <button type="button" onClick={retry} className="inline-flex items-center gap-2 rounded-lg p-2 font-semibold text-primary">
              <RefreshCw size={14} aria-hidden="true" /> Retry
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function CodingPanels({ stats, retry }) {
  const profiles = getActiveProfiles();
  if (!profiles.length) return null;
  const panels = profiles.filter(p => p.liveStats && ["github","leetcode"].includes(p.id));
  const others = profiles.filter(p => !panels.includes(p));
  return (
    <>
        <div className={panels.length === 1 ? "mx-auto max-w-2xl" : "grid gap-6 lg:grid-cols-2"}>
          {panels.map(profile => (
            <Panel key={profile.id} profile={profile} result={stats[profile.id]} retry={retry} />
          ))}
        </div>
        {others.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map(profile => (
              <div key={profile.id} className="min-w-0 rounded-2xl border border-default bg-card p-5">
                <ProfileLink profile={profile} />
              </div>
            ))}
          </div>
        )}
    </>
  );
}
