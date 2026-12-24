import { useReducedMotion } from "motion/react";
import useTypewriter from "../../hooks/useTypewriter";

function Typewriter({ words }) {
  const text = useTypewriter(words, 90, 45, 1800);

  const shouldReduceMotion = useReducedMotion();

  if (!words.length) return null;

  return (
    <div
      className="
        mt-5
        grid
        text-xl
        font-semibold
        leading-relaxed
        text-body
        sm:text-2xl
        xl:text-3xl
      "
    >
      {/* Reserve space to prevent layout shifting */}
      {words.map((word) => (
        <span
          key={word}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1"
        >
          {word}
        </span>
      ))}

      {/* Animated Text */}
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {text}

        {/* Blinking Cursor */}
        {!shouldReduceMotion && <span className="typewriter-cursor" />}
      </span>

      {/* Accessible Text */}
      <span className="sr-only">{words.join(", ")}</span>
    </div>
  );
}

export default Typewriter;
