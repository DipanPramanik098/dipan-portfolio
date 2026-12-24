import assert from "node:assert/strict";

import { personal } from "../src/data/personal.js";
import { socialLinks } from "../src/data/socialLinks.js";
import { navigationLinks } from "../src/data/navigation.js";
import { skillCategories } from "../src/data/skills.js";
import { notes } from "../src/data/notes.js";
import { projects } from "../src/data/projects.js";
import { education } from "../src/data/education.js";
import { experiences } from "../src/data/experience.js";
import { achievements } from "../src/data/achievements.js";
import { codingProfiles } from "../src/data/codingProfiles.js";

// Combine all skills
const allSkills = skillCategories.flatMap(
    (category) => category.skills
);

// Combine all notes
const allNotes = Object.values(notes).flat();

// Check unique IDs
function validateIds(items, name) {
    const ids = items.map((item) => item.id);

    assert.ok(
        ids.every((id) => typeof id === "string" && id.trim()),
        `Missing ID in ${name}`
    );

    assert.equal(
        ids.length,
        new Set(ids).size,
        `Duplicate IDs found in ${name}`
    );
}

// Validate personal information
assert.ok(personal.firstName, "First name is missing");
assert.ok(personal.lastName, "Last name is missing");

// Validate IDs
validateIds(socialLinks, "Social Links");
validateIds(navigationLinks, "Navigation");
validateIds(skillCategories, "Skill Categories");
validateIds(allSkills, "Skills");
validateIds(allNotes, "Notes");
validateIds(projects, "Projects");
validateIds(education, "Education");
validateIds(experiences, "Experience");
validateIds(achievements, "Achievements");
validateIds(codingProfiles, "Coding Profiles");

// Validate skill and notes mapping
const skillIds = allSkills.map((skill) => skill.id);

for (const id of skillIds) {
    assert.ok(
        Array.isArray(notes[id]),
        `Missing or invalid notes array for ${id}`
    );
}

for (const id of Object.keys(notes)) {
    assert.ok(
        skillIds.includes(id),
        `Unknown skill ID in notes: ${id}`
    );
}

// Validate projects
for (const project of projects) {
    assert.ok(project.title, "Project title missing");
    assert.ok(project.category, "Project category missing");

    assert.ok(
        Array.isArray(project.techStack),
        `Invalid tech stack for ${project.title}`
    );
}

// Display portfolio statistics
console.table({
    "Social Links": socialLinks.length,
    "Navigation Links": navigationLinks.length,
    "Skill Categories": skillCategories.length,
    "Total Skills": allSkills.length,
    "Total Notes": allNotes.length,
    "Total Projects": projects.length,
    "Featured Projects": projects.filter((p) => p.featured).length,
    "Education": education.length,
    "Experience": experiences.length,
    "Achievements": achievements.length,
    "Coding Platforms": codingProfiles.length,
});

console.log("✅ Portfolio data validation passed!");