import { useState } from "react";
import { portraitSizes, portraitSources } from "../../data/portrait";
import { personal } from "../../data/personal";
import FloatingTech from "./FloatingTech";

function ProfileImage() {
  const [failedImage, setFailedImage] = useState(null);

  const sources = portraitSources(personal.profileImage);
  const fullName = `${personal.firstName} ${personal.lastName}`;

  const initials = `${personal.firstName[0]}${personal.lastName[0]}`;

  const hasImage =
    personal.profileImage && failedImage !== personal.profileImage;

  return (
    <div
      className="
        group
        relative
        isolate
        aspect-square
        w-full
        max-w-64
        sm:max-w-80
        lg:max-w-96
      "
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          -z-10
          rounded-full
          bg-linear-to-br
          from-primary/30
          to-secondary/20
          blur-3xl
        "
      />

      {/* Outer Decorative Ring */}
      <div
        aria-hidden="true"
        className="
          absolute
          -inset-4
          rounded-full
          border
          border-dashed
          border-primary/30
        "
      />

      {/* Gradient Border */}
      <div
        className="
          relative
          h-full
          w-full
          rounded-full
          bg-linear-to-br
          from-primary
          via-indigo-400
          to-secondary
          p-[3px]
        "
      >
        {/* Inner Border */}
        <div
          className="
            h-full
            w-full
            rounded-full
            bg-background
            p-2
          "
        >
          {/* Image Container */}
          <div
            className="
              flex
              h-full
              w-full
              items-center
              justify-center
              overflow-hidden
              rounded-full
              bg-card
            "
          >
            {hasImage ? (
              <img
                srcSet={sources}
                sizes={sources ? portraitSizes : undefined}
                src={personal.profileImage}
                alt={fullName}
                width={800}
                height={800}
                fetchPriority="high"
                onError={() => setFailedImage(personal.profileImage)}
                className="
                  h-full
                  w-full
                  object-cover
                  object-center
                  transition-transform
                  duration-500
                  ease-out
                  motion-safe:group-hover:scale-105
                "
              />
            ) : (
              <span
                className="
                  gradient-text
                  font-heading
                  text-7xl
                  font-bold
                  sm:text-8xl
                "
              >
                {initials}
              </span>
            )}
          </div>
        </div>
      </div>
      {/* Floating Technology Icons */}
      <FloatingTech />
    </div>
  );
}

export default ProfileImage;
