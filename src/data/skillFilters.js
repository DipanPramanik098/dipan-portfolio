import { LayoutGrid, BadgeCheck, CodeXml, BookOpen, FileText } from "lucide-react";

import { getNotesBySkill } from "./notes.js";

export const skillFilters = [
  {
    id: "all",
    label: "All",
    icon: LayoutGrid,
    color: "var(--text-heading)",
    match: () => true,
  },

  {
    id: "proficient",
    label: "Proficient",
    icon: BadgeCheck,
    color: "#10B981",
    match: (skill) => skill.status === "Proficient",
  },

  {
    id: "practicing",
    label: "Practicing",
    icon: CodeXml,
    color: "#38BDF8",
    match: (skill) => skill.status === "Practicing",
  },

  {
    id: "learning",
    label: "Learning",
    icon: BookOpen,
    color: "#F59E0B",
    match: (skill) => skill.status === "Learning",
  },

  {
    id: "with-notes",
    label: "With Notes",
    icon: FileText,
    color: "#A78BFA",
    match: (skill) => getNotesBySkill(skill.id).length > 0,
  },
];

// Get filter configuration by ID
export function getSkillFilter(filterId) {
  return skillFilters.find((filter) => filter.id === filterId) ?? skillFilters[0];
}

// Calculate skill count for each filter
export function getSkillFilterCounts(categories) {
  const allSkills = categories.flatMap((category) => category.skills);

  return Object.fromEntries(
    skillFilters.map((filter) => [filter.id, allSkills.filter(filter.match).length])
  );
}

// Filter categories based on selected filter
export function filterSkillCategories(categories, filterId) {
  const selectedFilter = getSkillFilter(filterId);

  if (selectedFilter.id === "all") {
    return categories;
  }

  return categories
    .map((category) => ({
      ...category,
      skills: category.skills.filter(selectedFilter.match),
    }))
    .filter((category) => category.skills.length > 0);
}
