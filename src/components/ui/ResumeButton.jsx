import { Download, FileText } from "lucide-react";
import { personal } from "../../data/personal";

function ResumeButton() {
  if (!personal.resume) {
    return null;
  }

  return (
    <div
      className="
        inline-flex
        shrink-0
        items-center
        rounded-xl
        border
        border-primary/40
        bg-primary/10
        text-primary
        transition-colors
        duration-300
        hover:border-primary
      "
    >
      {/* Resume Preview */}
      <a
        href={personal.resume}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View resume in a new tab"
        className="
          flex
          h-11
          items-center
          gap-2
          rounded-l-xl
          px-4
          text-sm
          font-semibold
          transition-colors
          duration-300
          hover:bg-primary/15
        "
      >
        <FileText size={17} aria-hidden="true" />

        <span className="text-heading">Resume</span>
      </a>

      {/* Divider */}
      <span aria-hidden="true" className="h-5 w-px bg-primary/30" />

      {/* Resume Download */}
      <a
        href={personal.resume}
        download="Dipan-Pramanik-Resume.pdf"
        aria-label="Download resume"
        title="Download Resume"
        className="
          group
          flex
          size-11
          items-center
          justify-center
          rounded-r-xl
          transition-colors
          duration-300
          hover:bg-primary/15
        "
      >
        <Download
          size={18}
          aria-hidden="true"
          className="
            transition-transform
            duration-300
            group-hover:translate-y-0.5
          "
        />
      </a>
    </div>
  );
}

export default ResumeButton;
