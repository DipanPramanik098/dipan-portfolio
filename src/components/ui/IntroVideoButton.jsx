import { useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";

import { personal } from "../../data/personal";
import { hasIntroVideo } from "../../utils/video";

import VideoModal from "./VideoModal";

function IntroVideoButton() {
  const [isOpen, setIsOpen] = useState(false);

  const video = personal.introVideo;

  // Check video availability
  if (!hasIntroVideo(video)) {
    return null;
  }

  // Open video modal
  const openVideo = () => {
    setIsOpen(true);
  };

  // Close video modal
  const closeVideo = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Introduction Video Button */}

      <button
        type="button"
        onClick={openVideo}
        aria-haspopup="dialog"
        className="
          group
          mt-8
          inline-flex
          items-center
          gap-4
          rounded-full
          border
          border-primary/25
          bg-primary/5
          py-2
          pr-5
          pl-2
          transition-all
          duration-300
          hover:border-primary/60
          hover:bg-primary/10
          hover:shadow-lg
          hover:shadow-primary/10
          motion-safe:hover:-translate-y-1
        "
      >
        {/* Play Icon Container */}

        <span
          className="
            relative
            flex
            size-11
            shrink-0
            items-center
            justify-center
          "
        >
          {/* Pulse Ring */}

          <span
            aria-hidden="true"
            className="
              absolute
              inset-0
              rounded-full
              bg-primary/30
              motion-safe:animate-ping
            "
          />

          {/* Gradient Play Button */}

          <span
            className="
              relative
              flex
              size-11
              items-center
              justify-center
              rounded-full
              bg-linear-to-br
              from-primary
              to-secondary
              transition-transform
              duration-300
              motion-safe:group-hover:scale-105
            "
          >
            <Play
              size={18}
              fill="currentColor"
              aria-hidden="true"
              className="ml-0.5 text-background"
            />
          </span>
        </span>

        {/* Button Text */}

        <span
          className="
            text-left
            text-sm
            font-semibold
            text-heading
            transition-colors
            duration-300
            group-hover:text-primary
          "
        >
          Watch My Introduction
        </span>

        {/* Arrow Icon */}

        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="
            shrink-0
            text-muted
            transition-all
            duration-300
            group-hover:text-primary
            motion-safe:group-hover:translate-x-0.5
            motion-safe:group-hover:-translate-y-0.5
          "
        />
      </button>

      {/* Video Modal */}

      {isOpen && <VideoModal video={video} onClose={closeVideo} />}
    </>
  );
}

export default IntroVideoButton;
