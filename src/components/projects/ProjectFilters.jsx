import { motion as Motion } from "motion/react";

import { LayoutGrid, Layers, Monitor, BrainCircuit, FolderCode } from "lucide-react";

const categoryIcons = {
  All: LayoutGrid,
  "Full Stack": Layers,
  Frontend: Monitor,
  "AI/ML": BrainCircuit,
};

function ProjectFilters({ categories, activeCategory, onCategoryChange, counts }) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="
                flex flex-wrap items-center
                justify-center gap-3
            "
    >
      {categories.map((category) => {
        const Icon = categoryIcons[category] ?? FolderCode;

        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onCategoryChange(category)}
            className={`
                            relative isolate
                            inline-flex cursor-pointer
                            items-center gap-2.5
                            rounded-xl border
                            px-4 py-3
                            text-sm font-medium
                            transition-colors duration-200
                            focus-visible:outline-2
                            focus-visible:outline-primary
                            ${
                              isActive
                                ? "border-primary/50 text-primary"
                                : "border-default bg-card text-body hover:border-primary/40"
                            }
                        `}
          >
            {isActive && (
              <Motion.span
                layoutId="active-project-filter"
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

            <Icon size={17} aria-hidden="true" />

            {category}

            <span
              className="
                                rounded-md bg-primary/10
                                px-2 py-0.5
                                font-mono text-xs
                                font-semibold
                            "
            >
              {counts[category] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default ProjectFilters;
