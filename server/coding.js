// Server only. Public data, no credentials. Never accept an arbitrary upstream URL.
async function json(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(8500),
    headers: { "User-Agent": "DipanPortfolio/1.0", ...options.headers },
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}

export async function github(username) {
  const base = "https://api.github.com/users/" + encodeURIComponent(username);
  const user = await json(base);
  if (!Number.isInteger(user.public_repos)) throw new Error("Missing profile");

  async function stars() {
    let sum = 0;
    let seen = 0;
    for (let page = 1; seen < user.public_repos; page++) {
      const repos = await json(base + "/repos?type=owner&sort=full_name&per_page=100&page=" + page);
      if (!repos.length) break;
      for (const repo of repos) sum += repo.stargazers_count;
      seen += repos.length;
      if (repos.length < 100) break;
    }
    return seen === user.public_repos && Number.isFinite(sum) ? sum : null;
  }

  // Public activity is a sample, not a contribution calendar or a commit count.
  const [starCount, events] = await Promise.all([
    stars().catch(() => null),
    json(base + "/events/public?per_page=100").catch(() => null),
  ]);
  const activity = Array.isArray(events) ? events.slice(0, 5).map(event => ({
    id: event.id, repo: event.repo.name, date: event.created_at,
    action: event.type.replace(/Event$/, "").replace(/([a-z])([A-Z])/g, "$1 $2"),
  })) : null;
  return {
    repositories: user.public_repos, followers: user.followers,
    following: user.following, stars: starCount, activity,
  };
}

// LeetCode's public site queries are unofficial and may change independently.
export async function leetcode(username) {
  async function query(fields) {
    const response = await json("https://leetcode.com/graphql/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: "query Portfolio($username:String!) {" + fields + "}",
        variables: { username },
      }),
    });
    if (!response.data) throw new Error("No data");
    return response.data;
  }
  const [profile, contests] = await Promise.all([
    query(`matchedUser(username:$username) {
      profile { ranking }
      submitStatsGlobal { acSubmissionNum { difficulty count } }
    }`).catch(() => null),
    query(`userContestRanking(username:$username) {
      attendedContestsCount rating globalRanking
    }
    userContestRankingHistory(username:$username) {
      attended rating ranking contest { title startTime }
    }`).catch(() => null),
  ]);
  const user = profile?.matchedUser;
  const counts = Object.fromEntries((user?.submitStatsGlobal?.acSubmissionNum ?? [])
    .map(row => [row.difficulty, row.count]));
  const ranking = contests?.userContestRanking;
  const rows = contests?.userContestRankingHistory;
  if (!Number.isInteger(counts.All) && !ranking && !rows?.some(row => row.attended))
    throw new Error("No public statistics");
  const history = Array.isArray(rows) ? rows
    .filter(row => row.attended && Number.isFinite(row.rating) && row.contest?.startTime)
    .map(row => ({
      title: row.contest.title, time: row.contest.startTime,
      rank: row.ranking, rating: Math.round(row.rating),
    })).sort((a,b) => a.time - b.time) : null;
  return {
    counts, profileRank: user?.profile?.ranking,
    rating: Number.isFinite(ranking?.rating) ? Math.round(ranking.rating) : null,
    contestRank: ranking?.globalRanking, attended: ranking?.attendedContestsCount ?? history?.length,
    history,
  };
}
