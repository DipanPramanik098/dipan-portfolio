import { motion as Motion, useReducedMotion } from "motion/react";

const directions = {
  up: { x: 0, y: 30 },
  down: { x: 0, y: -30 },
  left: { x: -35, y: 0 },
  right: { x: 35, y: 0 },
};

function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();

  const offset = directions[direction] ?? directions.up;

  return (
    <Motion.div
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              x: offset.x,
              y: offset.y,
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

export default Reveal;
