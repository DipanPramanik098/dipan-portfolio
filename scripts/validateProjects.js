import process from "node:process";

import { existsSync, statSync } from "node:fs";

import { resolve, sep } from "node:path";

import { URL } from "node:url";

import { projects } from "../src/data/projects.js";

const errors = [];

const ids = new Set();

const validStatuses = ["Completed", "In Progress", "Planned", "Archived"];

let totalScreenshots = 0;
let totalThumbnails = 0;
let githubLinks = 0;
let liveLinks = 0;
let demoLinks = 0;

function validateImage(path, projectId) {
  if (typeof path !== "string" || !path.startsWith(`/projects/${projectId}/`)) {
    errors.push(`${projectId}: Invalid image path ${path}`);

    return;
  }

  const projectFolder = resolve("public/projects", projectId);

  const filePath = resolve("public", path.slice(1));

  if (!filePath.startsWith(projectFolder + sep)) {
    errors.push(`${projectId}: Unexpected image path`);

    return;
  }

  if (!/\.(webp|png|jpe?g|avif)$/i.test(path)) {
    errors.push(`${projectId}: Unsupported image format ${path}`);
  }

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    errors.push(`${projectId}: Missing image ${path}`);
  }
}

function isValidUrl(value) {
  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

for (const project of projects) {
  const { id, title, category, status, thumbnail, screenshots, links, techStack } = project;

  // Check ID
  if (!id || !/^[a-z0-9-]+$/.test(id) || ids.has(id)) {
    errors.push(`Invalid or duplicate project ID: ${id}`);

    continue;
  }

  ids.add(id);

  // Basic information
  if (!title?.trim()) {
    errors.push(`${id}: Missing project title`);
  }

  if (!category?.trim()) {
    errors.push(`${id}: Missing project category`);
  }

  if (!project.shortDescription?.trim()) {
    errors.push(`${id}: Missing short description`);
  }

  if (!validStatuses.includes(status)) {
    errors.push(`${id}: Invalid project status`);
  }

  // Array validation
  const arrayFields = ["description", "features", "challenges", "futureImprovements", "techStack"];

  for (const field of arrayFields) {
    if (
      !Array.isArray(project[field]) ||
      !project[field].every((item) => typeof item === "string" && item.trim().length > 0)
    ) {
      errors.push(`${id}: Invalid ${field}`);
    }
  }

  // Technology validation
  if (!Array.isArray(techStack) || !techStack.length) {
    errors.push(`${id}: Missing technology stack`);
  } else if (new Set(techStack).size !== techStack.length) {
    errors.push(`${id}: Duplicate technology`);
  }

  // Thumbnail
  if (thumbnail) {
    totalThumbnails++;

    validateImage(thumbnail, id);
  }

  // Screenshots
  if (!Array.isArray(screenshots)) {
    errors.push(`${id}: Invalid screenshots array`);
  } else {
    for (const screenshot of screenshots) {
      totalScreenshots++;

      validateImage(screenshot?.image, id);

      if (!screenshot?.alt?.trim()) {
        errors.push(`${id}: Missing screenshot alt text`);
      }
    }
  }

  // Links
  if (!links || typeof links !== "object") {
    errors.push(`${id}: Missing project links`);
  } else {
    for (const [type, url] of Object.entries(links)) {
      if (!url) continue;

      if (typeof url !== "string" || !isValidUrl(url)) {
        errors.push(`${id}: Invalid ${type} URL`);

        continue;
      }

      if (type === "github") githubLinks++;
      if (type === "live") liveLinks++;
      if (type === "demo") demoLinks++;
    }
  }

  // Project dates
  if (project.startDate && Number.isNaN(Date.parse(project.startDate))) {
    errors.push(`${id}: Invalid start date`);
  }

  if (project.endDate && Number.isNaN(Date.parse(project.endDate))) {
    errors.push(`${id}: Invalid end date`);
  }

  if (
    project.startDate &&
    project.endDate &&
    Date.parse(project.endDate) < Date.parse(project.startDate)
  ) {
    errors.push(`${id}: End date is before start date`);
  }
}

console.table({
  "Total Projects": projects.length,

  "Featured Projects": projects.filter((project) => project.featured).length,

  "Completed Projects": projects.filter((project) => project.status === "Completed").length,

  "In Progress": projects.filter((project) => project.status === "In Progress").length,

  "Project Thumbnails": totalThumbnails,

  "Project Screenshots": totalScreenshots,

  "GitHub Links": githubLinks,

  "Live Links": liveLinks,

  "Demo Links": demoLinks,

  "Validation Errors": errors.length,
});

if (errors.length > 0) {
  console.error("\nProject validation failed!");

  errors.forEach((error) => {
    console.error(`- ${error}`);
  });

  process.exitCode = 1;
} else {
  console.log("\n✅ Project validation passed!");
}
