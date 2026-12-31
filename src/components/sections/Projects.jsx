import { SearchX, RotateCcw, FolderCode, Star } from "lucide-react";

import Reveal from "../common/Reveal";
import SearchBar from "../ui/SearchBar";

import ProjectCard from "../projects/ProjectCard";
import ProjectFilters from "../projects/ProjectFilters";
import { lazy, Suspense } from "react";

import useProjects from "../../hooks/useProjects";

import { projects, getFeaturedProjects } from "../../data/projects";

const ProjectModal = lazy(() => import("../projects/ProjectModal"));

function Projects() {
  const {
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    selectedProject,
    categories,
    categoryCounts,
    visibleProjects,
    hasActiveFilters,
    resetFilters,
    openProject,
    closeProject,
  } = useProjects();

  const featuredCount = getFeaturedProjects().length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="
                section-padding relative
                scroll-mt-20
                border-t border-default
                bg-surface
            "
    >
      <div className="container-custom">
        {/* Section Heading */}
        <Reveal>
          <div className="mb-12 text-center">
            <div
              className="
                                mb-4 flex items-center
                                justify-center gap-3
                                font-mono text-xs
                                font-semibold uppercase
                                tracking-[0.18em]
                                text-primary sm:text-sm
                            "
            >
              <span aria-hidden="true" className="h-px w-8 bg-primary/60" />
              03 — Selected Work
              <span aria-hidden="true" className="h-px w-8 bg-primary/60" />
            </div>

            <h2
              id="projects-heading"
              className="
                                font-heading text-4xl
                                font-bold tracking-tight
                                text-heading sm:text-5xl
                            "
            >
              My <span className="gradient-text">Projects</span>
            </h2>

            <p
              className="
                                mx-auto mt-5 max-w-2xl
                                text-base leading-7
                                text-muted sm:text-lg
                            "
            >
              From full-stack applications to machine learning experiments, explore what I've built
              and what I'm working on.
            </p>
          </div>
        </Reveal>

        {/* Project Statistics */}
        <Reveal>
          <div
            className="
                            mb-10 flex flex-wrap
                            items-center justify-center
                            gap-4
                        "
          >
            <div
              className="
                                flex items-center gap-3
                                rounded-xl border border-default
                                bg-card px-5 py-3
                            "
            >
              <FolderCode size={20} className="text-primary" aria-hidden="true" />

              <span className="font-semibold text-heading">{projects.length}</span>

              <span className="text-sm text-muted">Projects</span>
            </div>

            <div
              className="
                                flex items-center gap-3
                                rounded-xl border border-default
                                bg-card px-5 py-3
                            "
            >
              <Star size={20} className="text-amber-500" aria-hidden="true" />

              <span className="font-semibold text-heading">{featuredCount}</span>

              <span className="text-sm text-muted">Featured</span>
            </div>
          </div>
        </Reveal>

        {/* Search and Filters */}
        <Reveal>
          <div className="mb-10 space-y-6">
            <div className="mx-auto max-w-2xl">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onClear={() => setSearchQuery("")}
                placeholder="Search projects, technologies or features..."
                enableShortcut={false}
              />
            </div>

            <ProjectFilters
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              counts={categoryCounts}
            />

            {/* Search Result Information */}
            <div
              className="
                                flex min-h-7 flex-wrap
                                items-center justify-center
                                gap-4
                            "
            >
              <div role="status" aria-live="polite">
                {hasActiveFilters && (
                  <p className="text-sm text-muted">
                    Showing{" "}
                    <span
                      className="
                                                font-semibold
                                                text-primary
                                            "
                    >
                      {visibleProjects.length}
                    </span>{" "}
                    of {projects.length} projects
                  </p>
                )}
              </div>

              {hasActiveFilters && visibleProjects.length > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="
                                            inline-flex cursor-pointer
                                            items-center gap-2
                                            rounded-lg px-3 py-1.5
                                            text-xs font-semibold
                                            text-primary
                                            hover:bg-primary/10
                                        "
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Reset All
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Project Grid */}
        {visibleProjects.length > 0 ? (
          <div
            className="
                            grid grid-cols-1
                            gap-6 md:grid-cols-2
                            xl:grid-cols-3
                        "
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={openProject} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div
            className="
                            flex flex-col
                            items-center justify-center
                            rounded-3xl border
                            border-dashed border-default
                            bg-card px-6 py-16
                            text-center
                        "
          >
            <div
              className="
                                mb-6 flex size-20
                                items-center justify-center
                                rounded-2xl
                                bg-primary/10 text-primary
                            "
            >
              <SearchX size={36} aria-hidden="true" />
            </div>

            <h3
              className="
                                font-heading text-2xl
                                font-bold text-heading
                            "
            >
              No Projects Found
            </h3>

            <p
              className="
                                mt-3 max-w-md
                                text-sm leading-7
                                text-muted
                            "
            >
              Try searching for another technology, project name or category.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="
                                mt-6 inline-flex
                                cursor-pointer items-center
                                gap-2 rounded-xl
                                border border-primary/30
                                bg-primary/10
                                px-6 py-3
                                text-sm font-semibold
                                text-primary
                                hover:bg-primary/20
                            "
            >
              <RotateCcw size={16} aria-hidden="true" />
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <Suspense fallback={<p role="status" className="sr-only">Loading project details</p>}>
          <ProjectModal key={selectedProject.id} project={selectedProject} onClose={closeProject} />
        </Suspense>
      )}
    </section>
  );
}

export default Projects;
