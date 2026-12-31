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

// Hero Content Stagger Animation

export const heroContainer = {
    hidden: {},

    visible: {
        transition: {
            delayChildren: stagger(0.08),
        },
    },
};


// Hero Content Fade Up Animation

export const heroFadeUp = {
    hidden: {
        opacity: 0,
        y: 24,
    },

    visible: {
        opacity: 1,
        y: 0,

        transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};


// Profile Image Animation

export const profileReveal = {
    hidden: {
        opacity: 1,
        scale: 0.9,
    },

    visible: {
        opacity: 1,
        scale: 1,

        transition: {
            duration: 0.7,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};


// Scroll Indicator Animation

export const scrollReveal = {
    hidden: {
        opacity: 0,
    },

    visible: {
        opacity: 1,

        transition: {
            duration: 0.5,
            delay: 0.7,
        },
    },
};