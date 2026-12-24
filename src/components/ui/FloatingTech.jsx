import { motion as Motion, useReducedMotion } from "motion/react";

import { floatingTech } from "../../data/floatingTech";

function FloatingTech() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20"
    >
      {floatingTech.map((tech) => {
        const Icon = tech.icon;

        return (
          <Motion.div
            key={tech.id}
            className={`
              absolute
              flex
              size-11
              items-center
              justify-center
              rounded-2xl
              border
              border-default
              bg-card/85
              shadow-lg
              shadow-black/10
              backdrop-blur-xl
              sm:size-14
              lg:size-16
              ${tech.position}
            `}
            animate={shouldReduceMotion ? { y: 0 } : { y: [0, -10, 0] }}
            transition={{
              duration: tech.duration,
              delay: tech.delay,
              repeat: shouldReduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon
              className="size-6 sm:size-7 lg:size-8"
              style={{ color: tech.color }}
            />
          </Motion.div>
        );
      })}
    </div>
  );
}

export default FloatingTech;
