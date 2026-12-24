import { useEffect, useRef, useId } from "react";
import { X, Video } from "lucide-react";

import useScrollLock from "../../hooks/useScrollLock";
import { getVideoSource } from "../../utils/video";

function VideoModal({ video, onClose }) {
  const dialogRef = useRef(null);

  const titleId = useId();

  const videoSource = getVideoSource(video);

  // Lock background scrolling
  useScrollLock(Boolean(videoSource));

  // Open modal
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !videoSource) return;

    dialog.showModal();

    return () => {
      dialog.close();
    };
  }, [videoSource]);

  // Close on outside click
  function handleOutsideClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  // Close on Escape key
  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  if (!videoSource) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClick={handleOutsideClick}
      onCancel={handleCancel}
      className="
        fixed
        m-auto
        w-[92%]
        max-w-4xl
        max-h-[90dvh]
        overflow-y-auto
        rounded-3xl
        border
        border-default
        bg-card
        p-0
        text-body
        shadow-2xl
        backdrop:bg-black/75
        backdrop:backdrop-blur-sm
      "
    >
      {/* Modal Content */}

      <div className="overflow-hidden rounded-3xl">
        {/* Modal Header */}

        <div
          className="
            flex
            items-center
            justify-between
            gap-4
            border-b
            border-default
            px-5
            py-4
            sm:px-6
          "
        >
          {/* Video Title */}

          <div className="flex items-center gap-3">
            <Video
              size={22}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />

            <h3
              id={titleId}
              className="
                font-heading
                text-lg
                font-semibold
                text-heading
                sm:text-xl
              "
            >
              {video.title}
            </h3>
          </div>

          {/* Close Button */}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="
              flex
              size-10
              shrink-0
              items-center
              justify-center
              rounded-full
              border
              border-default
              bg-surface
              text-muted
              transition-colors
              duration-300
              hover:border-red-500/40
              hover:bg-red-500/10
              hover:text-red-500
            "
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Video Player */}

        <div className="aspect-video w-full bg-black">
          {video.type === "youtube" ? (
            <iframe
              src={videoSource}
              title={video.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={videoSource}
              controls
              playsInline
              preload="metadata"
              poster={video.thumbnail || undefined}
              className="h-full w-full object-contain"
            >
              Your browser does not support video playback.
            </video>
          )}
        </div>

        {/* Video Description */}

        {video.description && (
          <div className="border-t border-default px-6 py-5">
            <p className="text-sm leading-6 text-muted">{video.description}</p>
          </div>
        )}
      </div>
    </dialog>
  );
}

export default VideoModal;
