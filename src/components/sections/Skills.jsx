import { useState } from "react";

import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import SkillCategory from "../skills/SkillCategory";
import { SearchX, FileText, RotateCcw, ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import SearchBar from "../ui/SearchBar";
import useSkillSearch from "../../hooks/useSkillSearch";
import { skillCategories } from "../../data/skills";
import { notes } from "../../data/notes";

import SkillFilters from "../skills/SkillFilters";

import { getSkillFilterCounts, filterSkillCategories } from "../../data/skillFilters";

function Skills() {
  // Expanded Categories State

  const [expandedCategories, setExpandedCategories] = useState(["programming"]);
  // Currently selected skill filter
  const [activeFilter, setActiveFilter] = useState("all");
  // Skill search
  // Search skills by keyword
  const {
    searchQuery,
    setSearchQuery,
    filteredCategories: searchedCategories,
    isSearching,
    clearSearch,
  } = useSkillSearch(skillCategories);

  // Calculate filter counts based on search results
  const filterCounts = getSkillFilterCounts(searchedCategories);

  // Apply selected filter after search
  const filteredCategories = filterSkillCategories(searchedCategories, activeFilter);

  // Calculate final matching skills
  const totalResults = filteredCategories.reduce(
    (total, category) => total + category.skills.length,
    0
  );

  // Check whether any filter is applied
  const isFiltering = activeFilter !== "all";

  // Check whether search or filter is active
  const hasActiveFilters = isSearching || isFiltering;

  // Check whether notes filter is selected
  const isNotesFilter = activeFilter === "with-notes";
  // Get currently visible category IDs
  const visibleCategoryIds = filteredCategories.map((category) => category.id);

  // Calculate currently expanded categories
  const expandedCount = visibleCategoryIds.filter((id) =>
    hasActiveFilters ? !collapsedSearchCategories.includes(id) : expandedCategories.includes(id)
  ).length;

  // Check whether all visible categories are expanded
  const isAllExpanded =
    visibleCategoryIds.length > 0 && expandedCount === visibleCategoryIds.length;
  // Track collapsed categories during search
  const [collapsedSearchCategories, setCollapsedSearchCategories] = useState([]);

  // Toggle Individual Category

  const toggleCategory = (categoryId) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId]
    );
  };

  // Handle search input
  function handleSearchChange(value) {
    setSearchQuery(value);
    setCollapsedSearchCategories([]);
  }

  // Reset search
  function handleClearSearch() {
    clearSearch();
    setCollapsedSearchCategories([]);
  }
  // Handle filter selection
  function handleFilterChange(filterId) {
    setActiveFilter(filterId);
    setCollapsedSearchCategories([]);
  }

  // Reset both search and filter
  function handleResetFilters() {
    clearSearch();
    setActiveFilter("all");
    setCollapsedSearchCategories([]);
  }
  // Toggle categories during search
  function toggleSearchCategory(categoryId) {
    setCollapsedSearchCategories((previous) =>
      previous.includes(categoryId)
        ? previous.filter((id) => id !== categoryId)
        : [...previous, categoryId]
    );
  }
  // Expand or collapse all visible categories
  function handleToggleAll() {
    // Search or filter mode
    if (hasActiveFilters) {
      setCollapsedSearchCategories(isAllExpanded ? visibleCategoryIds : []);

      return;
    }

    // Normal mode
    setExpandedCategories(isAllExpanded ? [] : visibleCategoryIds);
  }
  // Calculate total skills
  const totalSkills = skillCategories.reduce(
    (total, category) => total + category.skills.length,
    0
  );

  // Calculate total notes
  const totalNotes = Object.values(notes).flat().length;

  return (
    <section
      id="skills"
      className="
        section-padding
        relative
        overflow-hidden
        border-t
        border-default
        bg-background
      "
    >
      <div className="container-custom">
        {/* Section Heading */}

        <Reveal>
          <SectionHeading
            number="02"
            label="Technical Expertise"
            title="Skills &"
            highlight="Technologies"
            description="Explore my technical skills, computer science fundamentals and personal learning resources."
          />
        </Reveal>

        {/* Skills Overview */}

        <Reveal>
          <div
            className="
              mb-10
              flex
              flex-wrap
              items-center
              justify-center
              gap-4
            "
          >
            {/* Total Categories */}

            <div
              className="
                rounded-full
                border
                border-default
                bg-card
                px-5
                py-2.5
                text-sm
                text-muted
              "
            >
              <span className="mr-2 font-bold text-primary">{skillCategories.length}</span>
              Categories
            </div>

            {/* Total Skills */}

            <div
              className="
                rounded-full
                border
                border-default
                bg-card
                px-5
                py-2.5
                text-sm
                text-muted
              "
            >
              <span className="mr-2 font-bold text-secondary">{totalSkills}</span>
              Skills & Subjects
            </div>

            {/* Total Notes */}

            <div
              className="
                rounded-full
                border
                border-default
                bg-card
                px-5
                py-2.5
                text-sm
                text-muted
              "
            >
              <span className="mr-2 font-bold text-emerald-500">{totalNotes}</span>
              Study Notes
            </div>
          </div>
        </Reveal>

        {/* Future Search and Filter Area */}
        {/* Search Area */}
        {/* Search and Filter Area */}
        <Reveal>
          <div className="mb-10 space-y-6">
            {/* Search Bar */}
            <div className="mx-auto max-w-2xl">
              <SearchBar
                value={searchQuery}
                onChange={handleSearchChange}
                onClear={handleClearSearch}
                placeholder="Search skills, technologies or subjects..."
                enableShortcut={true}
              />
            </div>

            {/* Skill Filters */}
            <SkillFilters
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
              counts={filterCounts}
            />

            {/* Results Information */}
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
                    Showing <span className="font-semibold text-primary">{totalResults}</span>{" "}
                    {totalResults === 1 ? "skill" : "skills"} across{" "}
                    <span className="font-semibold text-secondary">
                      {filteredCategories.length}
                    </span>{" "}
                    {filteredCategories.length === 1 ? "category" : "categories"}
                  </p>
                )}
              </div>

              {/* Reset All */}
              {hasActiveFilters && totalResults > 0 && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="
                        inline-flex items-center
                        gap-2 rounded-lg
                        px-3 py-1.5
                        text-xs font-medium
                        text-primary
                        cursor-pointer
                        transition-colors duration-200
                        hover:bg-primary/10
                        focus-visible:outline-2
                        focus-visible:outline-primary
                    "
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Reset All
                </button>
              )}
            </div>
          </div>
        </Reveal>
        {/* Skill Categories */}

        {/* Interactive Skill Categories */}
        {/* Accordion Controls */}
        {filteredCategories.length > 0 && (
          <div
            className="
            mb-5 flex flex-wrap
            items-center justify-between
            gap-3
        "
          >
            {/* Expanded Categories Count */}
            <p
              className="
                font-mono text-xs
                text-muted sm:text-sm
            "
            >
              <span className="font-semibold text-primary">{expandedCount}</span>
              {" / "}
              <span className="text-heading">{filteredCategories.length}</span> Categories Expanded
            </p>

            {/* Expand / Collapse All Button */}
            <button
              type="button"
              onClick={handleToggleAll}
              className="
                group inline-flex
                cursor-pointer
                items-center gap-2
                rounded-xl border border-default
                bg-card px-4 py-2.5
                text-sm font-medium
                text-body
                transition-all duration-300
                hover:border-primary/50
                hover:bg-primary/10
                hover:text-primary
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-primary
            "
            >
              {isAllExpanded ? (
                <ChevronsDownUp
                  size={17}
                  aria-hidden="true"
                  className="
                        text-primary
                        transition-transform duration-300
                        motion-safe:group-hover:scale-110
                    "
                />
              ) : (
                <ChevronsUpDown
                  size={17}
                  aria-hidden="true"
                  className="
                        text-primary
                        transition-transform duration-300
                        motion-safe:group-hover:scale-110
                    "
                />
              )}

              <span>{isAllExpanded ? "Collapse All" : "Expand All"}</span>
            </button>
          </div>
        )}
        {/* Filtered Skill Categories */}
        {filteredCategories.length > 0 ? (
          <div className="space-y-5">
            {filteredCategories.map((category) => (
              <Reveal key={category.id}>
                <SkillCategory
                  category={category}
                  isExpanded={
                    hasActiveFilters
                      ? !collapsedSearchCategories.includes(category.id)
                      : expandedCategories.includes(category.id)
                  }
                  onToggle={hasActiveFilters ? toggleSearchCategory : toggleCategory}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          /* Empty Search Results */
          /* Empty Search and Filter Results */
          <div
            className="
        flex flex-col items-center
        justify-center rounded-3xl
        border border-dashed border-default
        bg-card px-6 py-16
        text-center
    "
          >
            {/* Empty State Icon */}
            <div
              className="
            mb-6 flex size-20
            items-center justify-center
            rounded-2xl bg-primary/10
            text-primary
        "
            >
              {isNotesFilter ? (
                <FileText size={36} aria-hidden="true" />
              ) : (
                <SearchX size={36} aria-hidden="true" />
              )}
            </div>

            {/* Empty State Title */}
            <h3
              className="
            font-heading text-2xl
            font-bold text-heading
        "
            >
              {isNotesFilter && !isSearching
                ? "Study Notes Coming Soon"
                : "No Matching Skills Found"}
            </h3>

            {/* Empty State Description */}
            <p
              className="
            mt-3 max-w-md
            break-words text-sm
            leading-7 text-muted
        "
            >
              {isNotesFilter && !isSearching
                ? "I'm preparing my personal study notes and learning resources. They will be available here for free download."
                : "Try a different keyword or select another filter to discover more skills."}
            </p>

            {/* Reset Button */}
            <button
              type="button"
              onClick={handleResetFilters}
              className="
            mt-6 inline-flex
            items-center gap-2
            cursor-pointer rounded-xl
            border border-primary/30
            bg-primary/10 px-6 py-3
            text-sm font-semibold
            text-primary
            transition-all duration-300
            hover:bg-primary/20
            focus-visible:outline-2
            focus-visible:outline-primary
        "
            >
              <RotateCcw size={16} aria-hidden="true" />
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Skills;
