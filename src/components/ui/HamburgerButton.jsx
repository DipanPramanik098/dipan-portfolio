function HamburgerButton({ isOpen, onToggle, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggle}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-controls={isOpen ? "mobile-menu" : undefined}
      aria-expanded={isOpen}
      className="
        flex
        size-11
        shrink-0
        flex-col
        items-center
        justify-center
        gap-1.5
        rounded-xl
        border
        border-default
        bg-card
        transition-colors
        duration-300
        hover:border-primary
        xl:hidden
      "
    >
      {/* Top Line */}
      <span
        aria-hidden="true"
        className={`
          h-0.5
          w-5
          rounded-full
          bg-heading
          transition-transform
          duration-300
          ease-in-out
          ${isOpen ? "translate-y-2 rotate-45" : ""}
        `}
      />

      {/* Middle Line */}
      <span
        aria-hidden="true"
        className={`
          h-0.5
          w-5
          rounded-full
          bg-heading
          transition-all
          duration-300
          ease-in-out
          ${isOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"}
        `}
      />

      {/* Bottom Line */}
      <span
        aria-hidden="true"
        className={`
          h-0.5
          w-5
          rounded-full
          bg-heading
          transition-transform
          duration-300
          ease-in-out
          ${isOpen ? "-translate-y-2 -rotate-45" : ""}
        `}
      />
    </button>
  );
}

export default HamburgerButton;
