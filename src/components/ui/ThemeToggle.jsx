import { Sun, Moon } from "lucide-react";

function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light Mode" : "Dark Mode"}
      className="
        relative
        flex
        size-11
        items-center
        justify-center
        overflow-hidden
        rounded-full
        border
        border-default
        bg-card
        transition-all
        duration-300
        hover:border-primary
        hover:shadow-lg
        active:scale-95
      "
    >
      {/* Sun Icon */}
      <Sun
        aria-hidden="true"
        className={`absolute size-5 text-amber-400 transition-all duration-300 ${
          isDark
            ? "rotate-0 scale-100 opacity-100"
            : "rotate-90 scale-0 opacity-0"
        }`}
      />

      {/* Moon Icon */}
      <Moon
        aria-hidden="true"
        className={`absolute size-5 text-indigo-600 transition-all duration-300 ${
          isDark
            ? "-rotate-90 scale-0 opacity-0"
            : "rotate-0 scale-100 opacity-100"
        }`}
      />
    </button>
  );
}

export default ThemeToggle;
