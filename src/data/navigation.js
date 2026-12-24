import { hasExperience } from "./experience.js";
import { hasAchievements } from "./achievements.js";
import { hasCodingProfiles } from "./codingProfiles.js";

export const navigationLinks = [
    {
        id: "home",
        label: "Home",
        href: "#home",
        visible: true,
    },
    {
        id: "about",
        label: "About",
        href: "#about",
        visible: true,
    },
    {
        id: "skills",
        label: "Skills",
        href: "#skills",
        visible: true,
    },
    {
        id: "projects",
        label: "Projects",
        href: "#projects",
        visible: true,
    },
    {
        id: "coding",
        label: "Coding",
        href: "#coding",
        visible: hasCodingProfiles(),
    },
    {
        id: "education",
        label: "Education",
        href: "#education",
        visible: true,
    },
    {
        id: "experience",
        label: "Experience",
        href: "#experience",
        visible: hasExperience(),
    },
    {
        id: "achievements",
        label: "Achievements",
        href: "#achievements",
        visible: hasAchievements(),
    },
    {
        id: "contact",
        label: "Contact",
        href: "#contact",
        visible: true,
    },
];