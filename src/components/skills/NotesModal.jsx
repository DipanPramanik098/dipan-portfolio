import { useEffect, useRef, useState } from "react";

import { X, Search, BookOpen, FileSearch } from "lucide-react";

import { motion as Motion } from "motion/react";

import NoteCard from "./NoteCard";

import { sortNotesByChapter, searchNotes } from "../../utils/notes";

function NotesModal({ skill, notes, onClose }) {
  const dialogRef = useRef(null);

  const [query, setQuery] = useState("");

  const sortedNotes = sortNotesByChapter(notes);

  const filteredNotes = searchNotes(sortedNotes, query);

  const Icon = skill.icon;

  useEffect(() => {
    const dialog = dialogRef.current;

    const previousOverflow = document.body.style.overflow;

    const previousFocus = document.activeElement;

    dialog.showModal();

    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();

      document.body.style.overflow = previousOverflow;

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, []);

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="notes-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="
                fixed inset-0 m-auto
                w-[calc(100%-2rem)]
                max-w-2xl
                overflow-visible
                rounded-3xl
                border-0 bg-transparent
                p-0
                backdrop:bg-black/65
                backdrop:backdrop-blur-sm
            "
    >
      <Motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="
                    flex max-h-[85dvh]
                    flex-col overflow-hidden
                    rounded-3xl
                    border border-default
                    bg-card text-body
                    shadow-2xl
                "
      >
        {/* Modal Header */}
        <div
          className="
                        flex shrink-0
                        items-center justify-between
                        gap-4 border-b border-default
                        p-5 sm:p-6
                    "
        >
          <div className="flex min-w-0 items-center gap-4">
            <div
              className="
                                flex size-14 shrink-0
                                items-center justify-center
                                rounded-2xl bg-surface
                            "
            >
              <Icon size={30} style={{ color: skill.color }} aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <h3
                id="notes-modal-title"
                className="
                                    break-words font-heading
                                    text-xl font-bold
                                    text-heading sm:text-2xl
                                "
              >
                {skill.name} Notes
              </h3>

              <p
                className="
                                    mt-1 flex items-center
                                    gap-2 text-sm text-muted
                                "
              >
                <BookOpen size={15} aria-hidden="true" />
                {notes.length} {notes.length === 1 ? "Chapter" : "Chapters"}
              </p>
            </div>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close study notes"
            className="
                            flex size-11 shrink-0
                            cursor-pointer items-center
                            justify-center rounded-xl
                            border border-default
                            bg-surface text-muted
                            transition-colors duration-200
                            hover:border-primary/40
                            hover:text-primary
                            focus-visible:outline-2
                            focus-visible:outline-primary
                        "
          >
            <X size={21} />
          </button>
        </div>

        {/* Chapter Search */}
        {notes.length > 1 && (
          <div className="shrink-0 px-5 pt-5 sm:px-6">
            <div
              className="
                                flex items-center gap-3
                                rounded-xl border border-default
                                bg-surface px-4 py-3
                                transition-all duration-200
                                focus-within:border-primary
                                focus-within:ring-4
                                focus-within:ring-primary/10
                            "
            >
              <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />

              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search chapters or topics..."
                aria-label="Search chapters or topics"
                className="
                                    min-w-0 flex-1
                                    bg-transparent
                                    text-base text-heading
                                    outline-none
                                    placeholder:text-muted
                                "
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear chapter search"
                  className="
                                        cursor-pointer
                                        text-muted hover:text-primary
                                    "
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Scrollable Notes List */}
        <div
          className="
                        min-h-0 flex-1
                        overflow-y-auto
                        overscroll-contain
                        p-5 sm:p-6
                    "
        >
          {filteredNotes.length > 0 ? (
            <div className="space-y-4">
              {filteredNotes.map((note) => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          ) : (
            <div
              role="status"
              className="
                                flex flex-col
                                items-center justify-center
                                py-12 text-center
                            "
            >
              <FileSearch size={42} className="mb-4 text-primary" aria-hidden="true" />

              <h4
                className="
                                    font-heading text-lg
                                    font-semibold text-heading
                                "
              >
                No Chapters Found
              </h4>

              <p className="mt-2 text-sm text-muted">Try another chapter name or topic.</p>

              <button
                type="button"
                onClick={() => setQuery("")}
                className="
                                    mt-5 cursor-pointer
                                    rounded-lg bg-primary/10
                                    px-4 py-2 text-sm
                                    font-medium text-primary
                                "
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div
          className="
                        shrink-0 border-t border-default
                        px-5 py-4 text-center
                        text-xs text-muted
                    "
        >
          Personal study notes by Dipan Pramanik
        </div>
      </Motion.div>
    </dialog>
  );
}

export default NotesModal;
