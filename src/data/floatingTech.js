import { skillCategories } from "./skills.js";

// Combine all skills
const allSkills = skillCategories.flatMap(
    (category) => category.skills
);

// Floating technology configuration
const floatingConfig = [
    {
        id: "react",
        position: "left-[2%] top-[8%]",
        duration: 4,
        delay: 0,
    },

    {
        id: "java",
        position: "right-[2%] top-[12%]",
        duration: 4.5,
        delay: 0.5,
    },

    {
        id: "nodejs",
        position: "bottom-[10%] left-0",
        duration: 5,
        delay: 1,
    },

    {
        id: "mongodb",
        position: "bottom-[6%] right-[5%]",
        duration: 4.2,
        delay: 1.5,
    },
];

// Connect configuration with skill data
export const floatingTech = floatingConfig.flatMap(
    (config) => {
        const skill = allSkills.find(
            (skill) => skill.id === config.id
        );

        if (!skill) return [];

        return [
            {
                ...skill,
                ...config,
            },
        ];
    }
);