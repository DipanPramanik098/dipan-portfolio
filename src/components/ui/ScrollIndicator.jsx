import { ChevronDown } from "lucide-react";

function ScrollIndicator({ href = "#about" }) {
  return (
    <a
      href={href}
      aria-label="Scroll to explore the About section"
      className="
        group
        inline-flex
        flex-col
        items-center
        gap-2
        text-muted
        transition-colors
        duration-300
        hover:text-primary
      "
    >
      {/* Mouse Outline */}
      <span
        aria-hidden="true"
        className="
          relative
          flex
          h-9
          w-6
          justify-center
          rounded-full
          border-2
          border-current
        "
      >
        {/* Animated Mouse Wheel */}
        <span
          className="
            scroll-wheel
            absolute
            top-1.5
            h-2
            w-1
            rounded-full
            bg-primary
          "
        />
      </span>

      {/* Scroll Text */}
      <span
        className="
          font-mono
          text-xs
          uppercase
          tracking-widest
        "
      >
        Scroll to explore
      </span>

      {/* Down Arrow */}
      <ChevronDown size={18} aria-hidden="true" className="scroll-arrow" />
    </a>
  );
}

export default ScrollIndicator;
