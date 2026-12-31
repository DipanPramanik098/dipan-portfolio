import { BadgeCheck, CodeXml, BookOpen } from "lucide-react";

const statusConfig = {
  Proficient: {
    icon: BadgeCheck,
    styles:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 [[data-theme=dark]_&]:text-emerald-400",
  },

  Practicing: {
    icon: CodeXml,
    styles: "border-sky-500/20 bg-sky-500/10 text-sky-700 [[data-theme=dark]_&]:text-sky-400",
  },

  Learning: {
    icon: BookOpen,
    styles:
      "border-amber-500/20 bg-amber-500/10 text-amber-800 [[data-theme=dark]_&]:text-amber-400",
  },
};

function SkillStatusBadge({ status }) {
  const config = statusConfig[status];

  if (!config) {
    return null;
  }

  const Icon = config.icon;

  return (
    <span
      className={`
                inline-flex items-center
                justify-center gap-1.5
                rounded-full border
                px-3 py-1.5
                text-xs font-medium
                ${config.styles}
            `}
    >
      <Icon size={13} aria-hidden="true" />

      {status}
    </span>
  );
}

export default SkillStatusBadge;
