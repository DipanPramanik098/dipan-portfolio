import { ArrowUpRight, Star } from "lucide-react";

import ProjectImage from "./ProjectImage";
import ProjectStatus from "./ProjectStatus";
import ProjectLinks from "./ProjectLinks";
import TechStack from "./TechStack";

function ProjectCard({ project, onOpen }) {
  return (
    <article
      className="
                group relative flex h-full
                flex-col overflow-hidden
                rounded-3xl
                border border-default
                bg-card
                transition-all duration-300
                hover:border-primary/40
                hover:shadow-xl
                hover:shadow-primary/10
                motion-safe:hover:-translate-y-1.5
            "
    >
      {/* Project Thumbnail */}
      <div className="relative">
        <ProjectImage project={project} />

        {/* Featured Badge */}
        {project.featured && (
          <span
            className="
                            absolute top-4 left-4
                            inline-flex items-center
                            gap-1.5 rounded-full
                            border border-amber-400/30
                            bg-black/70
                            px-3 py-1.5
                            text-xs font-semibold
                            text-amber-300
                            backdrop-blur-md
                        "
          >
            <Star size={13} fill="currentColor" aria-hidden="true" />
            Featured
          </span>
        )}
      </div>

      {/* Project Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Category and Status */}
        <div
          className="
                        mb-4 flex flex-wrap
                        items-center justify-between
                        gap-2
                    "
        >
          <span
            className="
                            font-mono text-xs
                            font-semibold uppercase
                            tracking-wider text-secondary
                        "
          >
            {project.category}
          </span>

          <ProjectStatus status={project.status} />
        </div>

        {/* Project Name */}
        <h3
          className="
                        font-heading text-2xl
                        font-bold text-heading
                        transition-colors duration-200
                        group-hover:text-primary
                    "
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          className="
                        mt-3 text-sm
                        leading-7 text-muted
                    "
        >
          {project.shortDescription}
        </p>

        {/* Technology Stack */}
        <div className="mt-5 mb-6">
          <TechStack technologies={project.techStack} limit={4} />
        </div>

        {/* Actions */}
        <div
          className="
                        mt-auto space-y-4
                        border-t border-default pt-5
                    "
        >
          <ProjectLinks project={project} />

          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            aria-label={`View Project Details for ${project.title}`}
            className="
                            inline-flex w-full
                            cursor-pointer items-center
                            justify-center gap-2
                            rounded-xl border
                            border-primary/20
                            bg-primary/10
                            px-5 py-3.5
                            text-sm font-semibold
                            text-primary
                            transition-all duration-300
                            hover:border-primary/50
                            hover:bg-primary/20
                            focus-visible:outline-2
                            focus-visible:outline-primary
                        "
          >
            View Project Details
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="
                                transition-transform duration-300
                                motion-safe:group-hover:translate-x-0.5
                                motion-safe:group-hover:-translate-y-0.5
                            "
            />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
