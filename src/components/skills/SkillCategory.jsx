import { ChevronDown } from "lucide-react";
import SkillCard from "./SkillCard";
function SkillCategory({ category, isExpanded, onToggle }) {
  const Icon = category.icon;

  const panelId = `skills-panel-${category.id}`;

  const buttonId = `skills-button-${category.id}`;

  return (
    <div
      className={`
        overflow-hidden
        rounded-2xl
        border
        bg-card
        transition-colors
        duration-300
        ${isExpanded ? "border-primary/40" : "border-default hover:border-primary/25"}
      `}
    >
      {/* Category Header */}

      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => onToggle(category.id)}
          className="
            flex
            w-full
            items-center
            justify-between
            gap-4
            p-4
            text-left
            transition-colors
            duration-300
            hover:bg-primary/5
            focus-visible:outline-offset-[-3px]
            sm:p-6
          "
        >
          {/* Left Side */}

          <span className="flex min-w-0 items-center gap-4">
            {/* Category Icon */}

            <span
              className={`
                flex
                size-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                transition-colors
                duration-300
                sm:size-12
                ${isExpanded ? "bg-primary/20 text-primary" : "bg-surface text-muted"}
              `}
            >
              <Icon size={23} aria-hidden="true" />
            </span>

            {/* Category Name */}

            <span
              className="
                font-heading
                text-base
                font-semibold
                text-heading
                sm:text-xl
              "
            >
              {category.title}
            </span>
          </span>

          {/* Right Side */}

          <span className="flex shrink-0 items-center gap-3">
            {/* Skill Count */}

            <span
              className="
                rounded-full
                bg-surface
                px-3
                py-1.5
                font-mono
                text-sm
                text-secondary
              "
            >
              {category.skills.length}
            </span>

            {/* Animated Chevron */}

            <ChevronDown
              size={20}
              aria-hidden="true"
              className={`
                transition-transform
                duration-300
                ${isExpanded ? "rotate-180 text-primary" : "rotate-0 text-muted"}
              `}
            />
          </span>
        </button>
      </h3>

      {/* Accordion Content */}

      <div
        id={panelId}
        aria-labelledby={buttonId}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        className={`
          grid
          transition-[grid-template-rows]
          duration-300
          ease-in-out
          ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
        `}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-default p-5 sm:p-6">
            {/* Temporary Skill Items */}

            {/* Skills Grid */}
            {/* Skills Grid */}
            <div
              className="
        grid grid-cols-1
        gap-4
        min-[380px]:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
    "
            >
              {isExpanded && category.skills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillCategory;
