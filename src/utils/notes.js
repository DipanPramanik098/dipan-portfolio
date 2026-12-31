// Sort notes by chapter number
export function sortNotesByChapter(notes = []) {
  return [...notes].sort((a, b) => (a.chapter ?? 0) - (b.chapter ?? 0));
}

// Filter notes by title, description or chapter
export function searchNotes(notes = [], query = "") {
  const keyword = query.trim().toLowerCase();

  if (!keyword) {
    return notes;
  }

  return notes.filter((note) => {
    const searchableText = [note.title, note.description, note.language, `Chapter ${note.chapter}`]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(keyword);
  });
}

// Format date for display
export function formatNoteDate(date) {
  if (!date) {
    return "";
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

// Format chapter number
export function formatChapter(chapter) {
  return String(chapter).padStart(2, "0");
}

// Extract file name for downloading
export function getDownloadFileName(file) {
  return file.split("/").pop();
}
