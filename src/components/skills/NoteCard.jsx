import { FileText, Eye, Download, CalendarDays, Languages } from "lucide-react";

import { formatChapter, formatNoteDate, getDownloadFileName } from "../../utils/notes";

function NoteCard({ note }) {
  const formattedDate = formatNoteDate(note.updatedAt);

  return (
    <article
      className="
                group rounded-2xl
                border border-default
                bg-surface p-5
                transition-all duration-300
                hover:border-primary/40
            "
    >
      <div className="flex items-start gap-4">
        {/* PDF Icon */}
        <div
          className="
                        flex size-12 shrink-0
                        items-center justify-center
                        rounded-xl bg-primary/10
                        text-primary
                    "
        >
          <FileText size={24} aria-hidden="true" />
        </div>

        {/* Notes Information */}
        <div className="min-w-0 flex-1">
          <span
            className="
                            font-mono text-xs
                            font-semibold tracking-wider
                            text-primary
                        "
          >
            CHAPTER {formatChapter(note.chapter)}
          </span>

          <h4
            className="
                            mt-1 break-words
                            font-heading text-lg
                            font-semibold text-heading
                        "
          >
            {note.title}
          </h4>

          {note.description && (
            <p
              className="
                                mt-2 text-sm
                                leading-6 text-muted
                            "
            >
              {note.description}
            </p>
          )}

          {/* Metadata */}
          <div
            className="
                            mt-3 flex flex-wrap
                            items-center gap-4
                            text-xs text-muted
                        "
          >
            {note.language && (
              <span className="inline-flex items-center gap-1.5">
                <Languages size={14} aria-hidden="true" />

                {note.language}
              </span>
            )}

            {formattedDate && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={14} aria-hidden="true" />

                {formattedDate}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* PDF Actions */}
      <div
        className="
                    mt-5 grid grid-cols-1
                    gap-3 min-[400px]:grid-cols-2
                "
      >
        <a
          href={note.file}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Preview ${note.title}`}
          className="
                        inline-flex items-center
                        justify-center gap-2
                        rounded-xl border border-default
                        px-4 py-3
                        text-sm font-medium text-body
                        transition-colors duration-200
                        hover:border-primary/50
                        hover:text-primary
                        focus-visible:outline-2
                        focus-visible:outline-primary
                    "
        >
          <Eye size={17} aria-hidden="true" />
          Preview PDF
        </a>

        <a
          href={note.file}
          download={getDownloadFileName(note.file)}
          aria-label={`Download ${note.title}`}
          className="
                        inline-flex items-center
                        justify-center gap-2
                        rounded-xl border
                        border-primary/30
                        bg-primary/10
                        px-4 py-3
                        text-sm font-semibold text-primary
                        transition-colors duration-200
                        hover:bg-primary/20
                        focus-visible:outline-2
                        focus-visible:outline-primary
                    "
        >
          <Download size={17} aria-hidden="true" />
          Download
        </a>
      </div>
    </article>
  );
}

export default NoteCard;
