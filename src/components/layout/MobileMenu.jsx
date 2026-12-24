import { motion as Motion, useIsPresent, useReducedMotion } from "motion/react";
import { ChevronRight } from "lucide-react";

import { navigationLinks } from "../../data/navigation";
import ResumeButton from "../ui/ResumeButton";
import { staggerContainer, fadeUp } from "../../utils/animations";

function MobileMenu({ activeSection, onClose }) {
  const isPresent = useIsPresent();

  const visibleLinks = navigationLinks.filter((link) => link.visible);

  const shouldReduceMotion = useReducedMotion();
  return (
    <Motion.div
      id="mobile-menu"
      inert={!isPresent}
      initial={{
        opacity: 0,
        y: -20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: -20,
        transition: {
          duration: 0.2,
          ease: "easeIn",
        },
      }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className="
        absolute
        top-full
        left-0
        w-full
        max-h-[calc(100dvh-80px)]
        overflow-y-auto
        overscroll-contain
        border-b
        border-default
        bg-background/95
        backdrop-blur-xl
        shadow-xl
        shadow-black/10
        xl:hidden
      "
    >
      <div className="container-custom py-5">
        {/* Mobile Navigation Links */}
        <Motion.ul
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          className="flex flex-col gap-2"
        >
          {visibleLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <Motion.li
                key={link.id}
                variants={shouldReduceMotion ? undefined : fadeUp}
              >
                <a
                  href={link.href}
                  onClick={onClose}
                  aria-current={isActive ? "location" : undefined}
                  className={`
            group
            flex
            items-center
            justify-between
            rounded-xl
            px-4
            py-3.5
            text-base
            font-medium
            transition-colors
            duration-300
            ${
              isActive
                ? "bg-primary/10 text-primary"
                : "text-body hover:bg-surface hover:text-primary"
            }
          `}
                >
                  <span>{link.label}</span>

                  <ChevronRight
                    size={18}
                    aria-hidden="true"
                    className={`
              transition-transform
              duration-300
              group-hover:translate-x-1
              ${isActive ? "text-primary" : "text-muted"}
            `}
                  />
                </a>
              </Motion.li>
            );
          })}
        </Motion.ul>

        {/* Mobile Resume Button */}
        <div className="mt-5 border-t border-default pt-5 sm:hidden">
          <ResumeButton />
        </div>
      </div>
    </Motion.div>
  );
}

export default MobileMenu;
