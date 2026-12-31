import { useEffect, useRef, useState } from "react";

import { motion as Motion } from "motion/react";

import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  CalendarDays,
  Layers,
  Lightbulb,
  Target,
  Rocket,
} from "lucide-react";

import ProjectImage from "./ProjectImage";
import ProjectStatus from "./ProjectStatus";
import ProjectLinks from "./ProjectLinks";
import TechStack from "./TechStack";

// Reusable information list
function DetailList({ title, icon: Icon, items }) {
  if (!items?.length) {
    return null;
  }

  return (
    <div>
      <h4
        className="
                    mb-4 flex items-center
                    gap-2.5 font-heading
                    text-xl font-semibold
                    text-heading
                "
      >
        <Icon size={20} className="text-primary" aria-hidden="true" />

        {title}
      </h4>

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="
                            flex items-start gap-3
                            text-sm leading-6 text-body
                        "
          >
            <CheckCircle2
              size={17}
              className="
                                mt-1 shrink-0
                                text-secondary
                            "
              aria-hidden="true"
            />

            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatProjectDate(date) {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  const [imageIndex, setImageIndex] = useState(0);

  const screenshots = project.screenshots;

  const currentImage = screenshots[imageIndex];

  const hasMultipleImages = screenshots.length > 1;

  const hasLinks = Object.values(project.links).some((link) => link?.trim());

  useEffect(() => {
    const dialog = dialogRef.current;

    const previousOverflow = document.body.style.overflow;

    const previousFocus = document.activeElement;

    dialog.showModal();

    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();

      document.body.style.overflow = previousOverflow;

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, []);

  function nextImage() {
    if (!hasMultipleImages) return;

    setImageIndex((previous) => (previous + 1) % screenshots.length);
  }

  function previousImage() {
    if (!hasMultipleImages) return;

    setImageIndex((previous) => (previous - 1 + screenshots.length) % screenshots.length);
  }

  function handleKeyboard(event) {
    if (!hasMultipleImages) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextImage();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousImage();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onKeyDown={handleKeyboard}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
                fixed inset-0 m-auto
                w-[calc(100%-2rem)]
                max-w-3xl
                overflow-visible
                rounded-3xl border-0
                bg-transparent p-0
                backdrop:bg-black/70
                backdrop:backdrop-blur-sm
            "
    >
      <Motion.div
        initial={{
          opacity: 0,
          y: 24,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{ duration: 0.25 }}
        className="
                    flex max-h-[88dvh] flex-col
                    overflow-hidden rounded-3xl
                    border border-default
                    bg-card text-body
                    shadow-2xl
                "
      >
        {/* Header */}
        <div
          className="
                        flex shrink-0 items-center
                        justify-between gap-4
                        border-b border-default
                        p-5 sm:p-6
                    "
        >
          <div className="min-w-0">
            <p
              className="
                                mb-1 font-mono text-xs
                                uppercase tracking-wider
                                text-secondary
                            "
            >
              {project.category}
            </p>

            <h3
              id="project-modal-title"
              className="
                                break-words font-heading
                                text-xl font-bold
                                text-heading sm:text-2xl
                            "
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="
                            flex size-11 shrink-0
                            cursor-pointer
                            items-center justify-center
                            rounded-xl border border-default
                            bg-surface text-muted
                            transition-colors
                            hover:border-primary/40
                            hover:text-primary
                            focus-visible:outline-2
                            focus-visible:outline-primary
                        "
          >
            <X size={22} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          className="
                        min-h-0 flex-1
                        overflow-y-auto
                        overscroll-contain
                    "
        >
          {/* Screenshot Gallery */}
          <div className="relative">
            <ProjectImage
              key={currentImage?.image ?? project.id}
              project={project}
              src={currentImage?.image}
              alt={currentImage?.alt}
              contain={true}
            />

            {hasMultipleImages && (
              <>
                <button
                  type="button"
                  onClick={previousImage}
                  aria-label="Previous screenshot"
                  className="
                                        absolute top-1/2 left-3
                                        flex size-11 -translate-y-1/2
                                        cursor-pointer items-center
                                        justify-center rounded-full
                                        bg-black/70 text-white
                                        hover:bg-black/90
                                    "
                >
                  <ChevronLeft size={22} />
                </button>

                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next screenshot"
                  className="
                                        absolute top-1/2 right-3
                                        flex size-11 -translate-y-1/2
                                        cursor-pointer items-center
                                        justify-center rounded-full
                                        bg-black/70 text-white
                                        hover:bg-black/90
                                    "
                >
                  <ChevronRight size={22} />
                </button>

                <span
                  aria-live="polite"
                  className="
                                        absolute right-4 bottom-4
                                        rounded-full bg-black/70
                                        px-3 py-1.5 font-mono
                                        text-xs text-white
                                    "
                >
                  {imageIndex + 1} / {screenshots.length}
                </span>
              </>
            )}
          </div>

          {/* Project Information */}
          <div className="space-y-8 p-5 sm:p-8">
            {/* Status and Timeline */}
            <div
              className="
                                flex flex-wrap items-center
                                justify-between gap-3
                            "
            >
              <ProjectStatus status={project.status} />

              {project.startDate && (
                <span
                  className="
                                        inline-flex items-center
                                        gap-2 text-sm text-muted
                                    "
                >
                  <CalendarDays size={17} aria-hidden="true" />

                  {formatProjectDate(project.startDate)}

                  {project.endDate
                    ? ` – ${formatProjectDate(project.endDate)}`
                    : project.status === "In Progress"
                      ? " – Present"
                      : ""}
                </span>
              )}
            </div>

            {/* Overview */}
            <div>
              <h4
                className="
                                    mb-4 font-heading
                                    text-xl font-semibold
                                    text-heading
                                "
              >
                Project Overview
              </h4>

              <div className="space-y-4">
                {project.description.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="
                                            text-sm leading-7
                                            text-body sm:text-base
                                        "
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div>
              <h4
                className="
                                    mb-4 flex items-center
                                    gap-2.5 font-heading
                                    text-xl font-semibold
                                    text-heading
                                "
              >
                <Layers size={20} className="text-primary" aria-hidden="true" />
                Technology Stack
              </h4>

              <TechStack technologies={project.techStack} />
            </div>

            <DetailList title="Key Features" icon={Target} items={project.features} />

            <DetailList
              title="Challenges & Learnings"
              icon={Lightbulb}
              items={project.challenges}
            />

            <DetailList
              title="Future Improvements"
              icon={Rocket}
              items={project.futureImprovements}
            />

            {/* External Links */}
            {hasLinks && (
              <div
                className="
                                    border-t border-default
                                    pt-6
                                "
              >
                <ProjectLinks project={project} />
              </div>
            )}
          </div>
        </div>
      </Motion.div>
    </dialog>
  );
}

export default ProjectModal;
