import { motion as Motion } from "motion/react";
import { skillFilters } from "../../data/skillFilters";

function SkillFilters({ activeFilter, onFilterChange, counts }) {
  return (
    <div
      role="group"
      aria-label="Filter skills"
      className="
                flex flex-wrap items-center
                justify-center gap-3
            "
    >
      {skillFilters.map((filter) => {
        const Icon = filter.icon;

        const isActive = activeFilter === filter.id;

        const count = counts[filter.id] ?? 0;

        return (
          <button
            key={filter.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onFilterChange(filter.id)}
            className={`
                            group relative isolate
                            inline-flex items-center
                            justify-center gap-2.5
                            overflow-hidden
                            rounded-xl border
                            px-4 py-3
                            text-sm font-medium
                            cursor-pointer
                            transition-colors duration-300
                            focus-visible:outline-2
                            focus-visible:outline-offset-4
                            focus-visible:outline-primary
                            ${
                              isActive
                                ? "border-primary/50 text-primary"
                                : "border-default bg-card text-body hover:border-primary/40 hover:text-heading"
                            }
                        `}
          >
            {/* Animated Active Background */}
            {isActive && (
              <Motion.span
                layoutId="active-skill-filter"
                aria-hidden="true"
                className="
                                    absolute inset-0
                                    -z-10 rounded-xl
                                    bg-primary/10
                                "
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 32,
                }}
              />
            )}

            {/* Filter Icon */}
            <Icon
              size={18}
              aria-hidden="true"
              style={{
                color: filter.color,
              }}
              className="
                                shrink-0
                                transition-transform
                                duration-300
                                motion-safe:group-hover:scale-110
                            "
            />

            {/* Filter Label */}
            <span className="whitespace-nowrap">{filter.label}</span>

            {/* Dynamic Count Badge */}
            <span
              className={`
                                inline-flex
                                min-w-6 items-center
                                justify-center
                                rounded-md px-1.5 py-0.5
                                font-mono text-xs
                                font-semibold
                                transition-colors duration-300
                                ${
                                  isActive
                                    ? "bg-primary/20 text-primary"
                                    : "bg-surface text-muted group-hover:text-heading"
                                }
                            `}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default SkillFilters;
