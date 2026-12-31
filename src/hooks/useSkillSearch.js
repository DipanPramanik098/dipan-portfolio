import { useMemo, useState } from "react";

function useSkillSearch(categories) {
  const [searchQuery, setSearchQuery] = useState("");

  // Normalize search input
  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Check whether search is active
  const isSearching = normalizedQuery.length > 0;

  // Filter categories and skills
  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) {
      return categories;
    }

    return categories
      .map((category) => {
        const categoryMatches = category.title.toLowerCase().includes(normalizedQuery);

        // Show all skills when category matches
        if (categoryMatches) {
          return category;
        }

        // Otherwise filter individual skills
        const matchingSkills = category.skills.filter((skill) =>
          skill.name.toLowerCase().includes(normalizedQuery)
        );

        return {
          ...category,
          skills: matchingSkills,
        };
      })
      .filter((category) => category.skills.length > 0);
  }, [categories, normalizedQuery]);

  // Calculate total matching skills
  const totalResults = filteredCategories.reduce(
    (total, category) => total + category.skills.length,
    0
  );

  // Reset search
  function clearSearch() {
    setSearchQuery("");
  }

  return {
    searchQuery,
    setSearchQuery,
    filteredCategories,
    totalResults,
    isSearching,
    clearSearch,
  };
}

export default useSkillSearch;
