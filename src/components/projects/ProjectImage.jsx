import { useState } from "react";

import { BrainCircuit, CodeXml, Globe, ShoppingBag, MapPin, FolderCode } from "lucide-react";

const projectVisuals = {
  algoadda: {
    icon: CodeXml,
    color: "#A78BFA",
  },

  nextdestination: {
    icon: MapPin,
    color: "#2DD4BF",
  },

  "brain-tumor-classification": {
    icon: BrainCircuit,
    color: "#38BDF8",
  },

  shopglow: {
    icon: ShoppingBag,
    color: "#F472B6",
  },

  "personal-portfolio": {
    icon: Globe,
    color: "#818CF8",
  },
};

function ProjectImage({ project, src, alt, contain = false }) {
  const [failedImage, setFailedImage] = useState(null);

  const imageSource = src || project.thumbnail || project.screenshots[0]?.image;

  const visual = projectVisuals[project.id] ?? {
    icon: FolderCode,
    color: "#A78BFA",
  };

  const Icon = visual.icon;

  return (
    <div
      className="
                relative aspect-video
                w-full overflow-hidden
                bg-surface
            "
    >
      {imageSource && failedImage !== imageSource ? (
        <img
          src={imageSource}
          alt={alt ?? `${project.title} screenshot`}
          loading="lazy"
          decoding="async"
          onError={() => setFailedImage(imageSource)}
          className={`
                        h-full w-full
                        transition-transform duration-500
                        ${
                          contain
                            ? "object-contain"
                            : "object-cover motion-safe:group-hover:scale-105"
                        }
                    `}
        />
      ) : (
        <div
          className="
                        relative flex h-full
                        flex-col items-center
                        justify-center overflow-hidden
                        bg-[#0B1020]
                    "
        >
          {/* Background Glow */}
          <div
            aria-hidden="true"
            className="
                            absolute size-48
                            rounded-full opacity-20
                            blur-3xl
                        "
            style={{
              backgroundColor: visual.color,
            }}
          />

          {/* Grid Background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                                linear-gradient(
                                    #94a3b8 1px,
                                    transparent 1px
                                ),
                                linear-gradient(
                                    90deg,
                                    #94a3b8 1px,
                                    transparent 1px
                                )
                            `,
              backgroundSize: "32px 32px",
            }}
          />

          {/* Project Icon */}
          <div
            className="
                            relative mb-3 flex
                            size-16 items-center
                            justify-center rounded-2xl
                            border border-white/10
                            bg-white/5
                            transition-transform duration-300
                            motion-safe:group-hover:scale-110
                        "
          >
            <Icon size={34} style={{ color: visual.color }} aria-hidden="true" />
          </div>

          <span
            className="
                            relative px-4 text-center
                            font-heading text-lg
                            font-bold text-white
                        "
          >
            {project.title}
          </span>

          <span
            className="
                            relative mt-2 font-mono
                            text-xs uppercase
                            tracking-widest
                        "
            style={{ color: visual.color }}
          >
            {project.category}
          </span>
        </div>
      )}
    </div>
  );
}

export default ProjectImage;
