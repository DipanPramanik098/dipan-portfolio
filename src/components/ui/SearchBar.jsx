import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";

function SearchBar({
  value,
  onChange,
  onClear,
  placeholder = "Search...",
  enableShortcut = false,
}) {
  const inputRef = useRef(null);

  // Keyboard shortcut
  useEffect(() => {
    if (!enableShortcut) return;

    function handleShortcut(event) {
      const target = event.target;

      const isTyping =
        target instanceof HTMLElement &&
        (target.matches("input, textarea, select") || target.isContentEditable);

      if (
        event.key === "/" &&
        !isTyping &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !document.querySelector("dialog[open]")
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleShortcut);

    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, [enableShortcut]);

  // Clear search and restore focus
  function handleClear() {
    onClear();
    inputRef.current?.focus();
  }

  // Escape key
  function handleKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();

      if (value) {
        handleClear();
      } else {
        inputRef.current?.blur();
      }
    }
  }

  return (
    <div
      className="
                group relative flex w-full
                items-center gap-3
                rounded-2xl border border-default
                bg-card px-5 py-3.5
                transition-all duration-300
                hover:border-primary/40
                focus-within:border-primary
                focus-within:ring-4
                focus-within:ring-primary/10
            "
    >
      {/* Search Icon */}
      <Search
        size={20}
        aria-hidden="true"
        className="
                    shrink-0 text-muted
                    transition-colors duration-300
                    group-focus-within:text-primary
                "
      />

      {/* Search Input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label={placeholder}
        autoComplete="off"
        spellCheck={false}
        className="
                    min-w-0 flex-1
                    bg-transparent
                    text-base text-heading
                    outline-none
                    placeholder:text-muted
                "
      />

      {/* Clear Button */}
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="
                        flex size-8 shrink-0
                        items-center justify-center
                        rounded-lg text-muted
                        transition-colors duration-200
                        hover:bg-primary/10
                        hover:text-primary
                        focus-visible:outline-2
                        focus-visible:outline-primary
                        cursor-pointer
                    "
        >
          <X size={18} />
        </button>
      )}

      {/* Keyboard Shortcut Hint */}
      {!value && enableShortcut && (
        <kbd
          aria-hidden="true"
          className="
                        hidden size-7 shrink-0
                        items-center justify-center
                        rounded-md border border-default
                        bg-surface font-mono
                        text-sm text-muted
                        md:flex
                    "
        >
          /
        </kbd>
      )}
    </div>
  );
}

export default SearchBar;
