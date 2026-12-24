import { getStatistics } from "../../data/statistics";
import StatCard from "../ui/StatCard";

function Statistics({ problemsSolved = null, repositories = null }) {
  const statistics = getStatistics({
    problemsSolved,
    repositories,
  });

  if (statistics.length === 0) {
    return null;
  }

  return (
    <div
      className="
        grid
        grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]
        gap-5
        md:gap-6
      "
    >
      {statistics.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </div>
  );
}

export default Statistics;
