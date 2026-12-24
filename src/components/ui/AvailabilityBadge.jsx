import { personal } from "../../data/personal";

function AvailabilityBadge() {
  if (!personal.availableForWork) {
    return null;
  }

  return (
    <div
      className="
        inline-flex
        items-center
        gap-2.5
        rounded-full
        border
        border-emerald-500/25
        bg-emerald-500/10
        px-4
        py-2
        text-sm
        font-medium
        text-body
      "
    >
      {/* Animated Status Indicator */}
      <span aria-hidden="true" className="relative flex size-2.5">
        {/* Outer Pulse */}
        <span
          className="
            absolute
            inline-flex
            size-full
            rounded-full
            bg-emerald-400
            opacity-75
            motion-safe:animate-ping
          "
        />

        {/* Inner Dot */}
        <span
          className="
            relative
            inline-flex
            size-2.5
            rounded-full
            bg-emerald-500
          "
        />
      </span>

      {/* Status Text */}
      <span>Available for Opportunities</span>
    </div>
  );
}

export default AvailabilityBadge;
