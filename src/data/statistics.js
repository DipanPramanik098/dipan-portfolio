import {
  FolderCode,
  Layers,
  CodeXml,
  GitFork,
} from "lucide-react";

import { projects } from "./projects.js";
import { skillCategories } from "./skills.js";

// Calculate total skills
const totalSkills = skillCategories.reduce(
  (total, category) => total + category.skills.length,
  0
);

// Generate portfolio statistics
export function getStatistics({
  problemsSolved = null,
  repositories = null,
} = {}) {
  return [
    {
      id: "projects",
      label: "Projects",
      value: projects.length,
      icon: FolderCode,
      color: "text-primary",
      background: "bg-primary/10",
    },

    {
      id: "skills",
      label: "Skills & Subjects",
      value: totalSkills,
      icon: Layers,
      color: "text-secondary",
      background: "bg-secondary/10",
    },

    {
      id: "problems",
      label: "Problems Solved",
      value: problemsSolved,
      icon: CodeXml,
      color: "text-emerald-500",
      background: "bg-emerald-500/10",
    },

    {
      id: "repositories",
      label: "Public Repositories",
      value: repositories,
      icon: GitFork,
      color: "text-amber-500",
      background: "bg-amber-500/10",
    },
  ].filter((stat) => Number.isFinite(stat.value));
}