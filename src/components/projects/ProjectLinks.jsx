import { ExternalLink, PlayCircle } from "lucide-react";

import { FaGithub } from "react-icons/fa6";

function ProjectLinks({ project }) {
  const links = [
    {
      label: "GitHub",
      href: project.links.github,
      icon: FaGithub,
    },
    {
      label: "Live Site",
      href: project.links.live,
      icon: ExternalLink,
    },
    {
      label: "Demo",
      href: project.links.demo,
      icon: PlayCircle,
    },
  ].filter((link) => /^https?:\/\//i.test(link.href?.trim() ?? ""));

  if (links.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {links.map((link) => {
        const Icon = link.icon;

        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} ${link.label}`}
            className="
                            inline-flex items-center
                            gap-2 rounded-lg
                            border border-default
                            px-3 py-2.5
                            text-sm font-medium
                            text-body
                            transition-colors duration-200
                            hover:border-primary/50
                            hover:bg-primary/10
                            hover:text-primary
                            focus-visible:outline-2
                            focus-visible:outline-primary
                        "
          >
            <Icon size={17} aria-hidden="true" />

            {link.label}
          </a>
        );
      })}
    </div>
  );
}

export default ProjectLinks;
