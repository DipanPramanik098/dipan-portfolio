import { BookOpen } from "lucide-react";

import { personal } from "../../data/personal";

function CurrentlyLearning() {
  const learning = personal.currentlyLearning ?? [];

  if (learning.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      {/* Heading */}

      <div className="mb-4 flex items-center gap-2.5">
        <BookOpen size={19} className="text-primary" aria-hidden="true" />

        <h4 className="font-heading text-lg font-semibold text-heading">
          Currently Learning
        </h4>

        {/* Status Indicator */}

        <span aria-hidden="true" className="relative ml-1 flex size-2">
          <span
            className="
              absolute
              inline-flex
              size-full
              rounded-full
              bg-emerald-400
              opacity-75
              motion-safe:animate-ping
            "
          />

          <span
            className="
              relative
              inline-flex
              size-2
              rounded-full
              bg-emerald-500
            "
          />
        </span>
      </div>

      {/* Learning Badges */}

      <ul className="flex flex-wrap gap-3">
        {learning.map((item) => {
          const Icon = item.icon;

          return (
            <li
              key={item.id}
              className="
                group
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-default
                bg-card
                px-4
                py-2.5
                text-sm
                font-medium
                text-body
                transition-colors
                duration-300
                hover:border-primary/50
                hover:bg-primary/5
              "
            >
              <Icon
                size={16}
                aria-hidden="true"
                className={`
                  shrink-0
                  transition-transform
                  duration-300
                  motion-safe:group-hover:scale-110
                  ${item.color}
                `}
              />

              <span>{item.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default CurrentlyLearning;
