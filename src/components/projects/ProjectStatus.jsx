const statusStyles = {
  Completed: {
    dot: "bg-emerald-500",
    label: "bg-emerald-500/10 text-emerald-700 [[data-theme=dark]_&]:text-emerald-400",
  },

  "In Progress": {
    dot: "bg-amber-500",
    label: "bg-amber-500/10 text-amber-800 [[data-theme=dark]_&]:text-amber-400",
  },

  Planned: {
    dot: "bg-sky-500",
    label: "bg-sky-500/10 text-sky-700 [[data-theme=dark]_&]:text-sky-400",
  },

  Archived: {
    dot: "bg-slate-500",
    label: "bg-surface text-muted",
  },
};

function ProjectStatus({ status }) {
  const config = statusStyles[status] ?? {
    dot: "bg-slate-500",
    label: "bg-surface text-muted",
  };

  return (
    <span
      className={`
                inline-flex items-center
                gap-2 rounded-full
                px-3 py-1.5
                text-xs font-medium
                ${config.label}
            `}
    >
      <span
        aria-hidden="true"
        className={`
                    size-2 rounded-full
                    ${config.dot}
                `}
      />

      {status}
    </span>
  );
}

export default ProjectStatus;
