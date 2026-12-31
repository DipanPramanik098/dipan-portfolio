import { useState } from "react";

import { projects, getProjectCategories } from "../data/projects";

function useProjects() {
  const [searchQuery, setSearchQuery] = useState("");

  const [activeCategory, setActiveCategory] = useState("All");

  const [selectedProject, setSelectedProject] = useState(null);

  const categories = getProjectCategories();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Search by name, category, technology or feature
  const searchedProjects = projects.filter((project) => {
    const searchableText = [
      project.title,
      project.category,
      project.shortDescription,
      ...project.techStack,
      ...project.features,
      ...project.description,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  // Calculate category counts
  const categoryCounts = Object.fromEntries(
    categories.map((category) => [
      category,
      category === "All"
        ? searchedProjects.length
        : searchedProjects.filter((project) => project.category === category).length,
    ])
  );

  // Apply selected category
  const filteredProjects = searchedProjects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  );

  // Featured projects appear first
  const visibleProjects = [...filteredProjects].sort(
    (a, b) => Number(b.featured) - Number(a.featured)
  );

  const hasActiveFilters = normalizedQuery.length > 0 || activeCategory !== "All";

  function resetFilters() {
    setSearchQuery("");
    setActiveCategory("All");
  }

  function openProject(project) {
    setSelectedProject(project);
  }

  function closeProject() {
    setSelectedProject(null);
  }

  return {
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
  };
}

export default useProjects;
