import { useState } from "react";

import { FileText, ArrowUpRight, Clock3 } from "lucide-react";

import { getNotesBySkill } from "../../data/notes";

import SkillStatusBadge from "./SkillStatusBadge";
import NotesModal from "./NotesModal";

function SkillCard({ skill }) {
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  const Icon = skill.icon;

  const skillNotes = getNotesBySkill(skill.id);

  const notesCount = skillNotes.length;

  const hasNotes = notesCount > 0;

  return (
    <>
      <article
        className="
                    group relative isolate
                    flex h-full flex-col
                    items-center overflow-hidden
                    rounded-2xl border border-default
                    bg-surface p-4
                    text-center sm:p-5
                    transition-all duration-300
                    hover:border-primary/40
                    hover:shadow-lg
                    hover:shadow-primary/10
                    focus-within:border-primary/40
                    motion-safe:hover:-translate-y-1
                "
      >
        {/* Technology Glow */}
        <div
          aria-hidden="true"
          className="
                        pointer-events-none absolute
                        -top-14 left-1/2
                        -z-10 size-32
                        -translate-x-1/2
                        rounded-full blur-3xl
                        opacity-0
                        transition-opacity duration-300
                        group-hover:opacity-20
                        group-focus-within:opacity-20
                    "
          style={{
            backgroundColor: skill.color,
          }}
        />

        {/* Technology Icon */}
        <div
          className="
                        mb-4 flex size-16 shrink-0
                        items-center justify-center
                        rounded-2xl
                        border border-default bg-card
                        transition-transform duration-300
                        motion-safe:group-hover:scale-110
                    "
        >
          <Icon
            size={34}
            style={{
              color: skill.color,
            }}
            aria-hidden="true"
          />
        </div>

        {/* Skill Name */}
        <h4
          className="
                        flex min-h-12
                        items-center justify-center
                        break-words font-heading
                        text-base font-semibold
                        leading-6 text-heading
                    "
        >
          {skill.name}
        </h4>

        {/* Skill Status */}
        <div className="mt-2 mb-5">
          <SkillStatusBadge status={skill.status} />
        </div>

        {/* Notes Area */}
        <div
          className="
                        mt-auto w-full
                        border-t border-default
                        pt-4
                    "
        >
          {hasNotes ? (
            <button
              type="button"
              onClick={() => setIsNotesOpen(true)}
              aria-haspopup="dialog"
              aria-label={`View ${notesCount} study notes for ${skill.name}`}
              className="
                                inline-flex w-full
                                cursor-pointer
                                items-center justify-center
                                gap-2 rounded-xl
                                border border-primary/20
                                bg-primary/10
                                px-2 py-3
                                text-xs font-semibold
                                text-primary
                                transition-all duration-300
                                hover:border-primary/50
                                hover:bg-primary/20
                                focus-visible:outline-2
                                focus-visible:outline-primary
                            "
            >
              <FileText size={15} className="shrink-0" aria-hidden="true" />

              <span>
                {notesCount} {notesCount === 1 ? "Note" : "Notes"}
              </span>

              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="
                                    shrink-0
                                    transition-transform
                                    duration-300
                                    motion-safe:group-hover:-translate-y-0.5
                                    motion-safe:group-hover:translate-x-0.5
                                "
              />
            </button>
          ) : (
            <div
              className="
                                flex min-h-11
                                items-center justify-center
                                gap-1.5
                                text-xs text-muted
                            "
            >
              <Clock3 size={14} className="shrink-0" aria-hidden="true" />

              <span>Notes Coming Soon</span>
            </div>
          )}
        </div>
      </article>

      {/* Notes Modal */}
      {isNotesOpen && hasNotes && (
        <NotesModal skill={skill} notes={skillNotes} onClose={() => setIsNotesOpen(false)} />
      )}
    </>
  );
}

export default SkillCard;
