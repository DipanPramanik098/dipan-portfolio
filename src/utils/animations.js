import { stagger } from "motion";

// Stagger Container Animation
export const staggerContainer = {
    hidden: {},

    visible: {
        transition: {
            delayChildren: stagger(0.04),
        },
    },
};

// Fade Up Animation
export const fadeUp = {
    hidden: {
        opacity: 0,
        y: 12,
    },

    visible: {
        opacity: 1,
        y: 0,

        transition: {
            duration: 0.25,
            ease: "easeOut",
        },
    },
};