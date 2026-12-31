import { CodeXml } from "lucide-react";

import { skillCategories } from "../../data/skills";

function normalizeName(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Build technology lookup table
const technologyMap = new Map(
  skillCategories
    .flatMap((category) => category.skills)
    .map((skill) => [normalizeName(skill.name), skill])
);

function TechStack({ technologies, limit }) {
  const visibleTechnologies = limit ? technologies.slice(0, limit) : technologies;

  const remainingCount = technologies.length - visibleTechnologies.length;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {visibleTechnologies.map((technology) => {
        const skill = technologyMap.get(normalizeName(technology));

        const Icon = skill?.icon ?? CodeXml;

        return (
          <span
            key={technology}
            className="
                            inline-flex items-center
                            gap-1.5 rounded-lg
                            border border-default
                            bg-surface px-2.5 py-1.5
                            text-xs font-medium
                            text-body
                            transition-colors duration-200
                            hover:border-primary/40
                        "
          >
            <Icon
              size={14}
              aria-hidden="true"
              style={{
                color: skill?.color,
              }}
            />

            {technology}
          </span>
        );
      })}

      {remainingCount > 0 && (
        <span
          className="
                        rounded-lg bg-primary/10
                        px-2.5 py-1.5
                        text-xs font-semibold
                        text-primary
                    "
        >
          +{remainingCount} more
        </span>
      )}
    </div>
  );
}

export default TechStack;
