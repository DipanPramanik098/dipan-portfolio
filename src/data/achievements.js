import { Award } from "lucide-react";

export const achievements = [
  {
    id: "hackerrank-java",

    title: "Java (Basic)",
    category: "Certification",
    organization: "HackerRank",

    year: 2023,

    description:
      "Earned the HackerRank Java (Basic) certification.",

    icon: Award,
    image: "",
    credentialUrl: "",

    featured: true,
  },

  {
    id: "hackerrank-sql",

    title: "SQL (Basic)",
    category: "Certification",
    organization: "HackerRank",

    year: 2022,

    description:
      "Earned the HackerRank SQL (Basic) certification.",

    icon: Award,
    image: "",
    credentialUrl: "",

    featured: true,
  },
];

// Check achievement availability
export function hasAchievements() {
  return achievements.length > 0;
}

// Get featured achievements
export function getFeaturedAchievements() {
  return achievements.filter(
    (achievement) => achievement.featured
  );
}

// Get achievements by category
export function getAchievementsByCategory(category) {
  if (category === "All") {
    return achievements;
  }

  return achievements.filter(
    (achievement) => achievement.category === category
  );
}

// Get unique categories
export function getAchievementCategories() {
  return [
    "All",
    ...new Set(
      achievements.map((achievement) => achievement.category)
    ),
  ];
}