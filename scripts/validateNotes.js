import process from "node:process";
import { existsSync, statSync } from "node:fs";
import { resolve, sep } from "node:path";

import { notes } from "../src/data/notes.js";

const errors = [];

const noteIds = new Set();

const notesRoot = resolve("public/notes");

let totalNotes = 0;

let skillsWithNotes = 0;

for (const [skillId, chapters] of Object.entries(notes)) {
  if (!Array.isArray(chapters)) {
    errors.push(`${skillId}: Notes must be an array`);
    continue;
  }

  if (chapters.length > 0) {
    skillsWithNotes++;
  }

  const chapterNumbers = new Set();

  for (const note of chapters) {
    totalNotes++;

    if (!note || typeof note !== "object") {
      errors.push(`${skillId}: Invalid note entry`);
      continue;
    }

    // Validate unique note ID
    if (!note.id || noteIds.has(note.id)) {
      errors.push(`${skillId}: Missing or duplicate note ID ${note.id}`);
    }

    noteIds.add(note.id);

    // Validate chapter number
    if (!Number.isInteger(note.chapter) || note.chapter < 1) {
      errors.push(`${skillId}: Invalid chapter number`);
    }

    if (chapterNumbers.has(note.chapter)) {
      errors.push(`${skillId}: Duplicate chapter ${note.chapter}`);
    }

    chapterNumbers.add(note.chapter);

    // Validate title
    if (typeof note.title !== "string" || !note.title.trim()) {
      errors.push(`${skillId}: Missing note title`);
    }

    // Validate PDF path
    if (
      typeof note.file !== "string" ||
      !note.file.startsWith(`/notes/${skillId}/`) ||
      !note.file.toLowerCase().endsWith(".pdf")
    ) {
      errors.push(`${skillId}: Invalid PDF path ${note.file}`);

      continue;
    }

    const filePath = resolve("public", note.file.slice(1));

    const skillRoot = resolve(notesRoot, skillId);

    if (!filePath.startsWith(skillRoot + sep) || !filePath.startsWith(notesRoot + sep)) {
      errors.push(`${skillId}: PDF outside skill folder`);

      continue;
    }

    // Check PDF existence
    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
      errors.push(`${skillId}: PDF not found ${note.file}`);
    }

    // Validate optional date
    if (note.updatedAt && Number.isNaN(Date.parse(note.updatedAt))) {
      errors.push(`${skillId}: Invalid updated date`);
    }
  }
}

console.table({
  "Notes Categories": Object.keys(notes).length,
  "Skills With Notes": skillsWithNotes,
  "Total PDF Notes": totalNotes,
  "Validation Errors": errors.length,
});

if (errors.length > 0) {
  console.error("\nNotes validation failed!");

  errors.forEach((error) => {
    console.error(`- ${error}`);
  });

  process.exitCode = 1;
} else {
  console.log("\n✅ Notes validation passed!");
}
