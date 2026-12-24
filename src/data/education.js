import {
    GraduationCap,
    School,
    BookOpen,
} from "lucide-react";

export const education = [
    {
        id: "btech",

        degree: "Bachelor of Technology",
        specialization: "Computer Science and Engineering",

        institution: "Netaji Subhash Engineering College",
        university: "MAKAUT",

        location: "Kolkata, West Bengal",

        startYear: 2022,
        endYear: 2026,

        score: {
            type: "CGPA",
            value: 7.39,
            max: 10,
        },

        icon: GraduationCap,
        logo: "",
        website: "",

        highlights: [
            "Data Structures and Algorithms",
            "Full Stack Web Development",
            "Database Management Systems",
            "Operating Systems",
            "Computer Networks",
            "Artificial Intelligence",
        ],
    },

    {
        id: "higher-secondary",

        degree: "Higher Secondary",
        specialization: "Science",

        institution: "",
        university: "",

        location: "West Bengal, India",

        startYear: 2021,
        endYear: 2022,

        score: {
            type: "Percentage",
            value: 94,
            max: 100,
        },

        icon: School,
        logo: "",
        website: "",

        highlights: [],
    },

    {
        id: "secondary",

        degree: "Secondary Education",
        specialization: "",

        institution: "",
        university: "",

        location: "West Bengal, India",

        startYear: 2019,
        endYear: 2020,

        score: {
            type: "Percentage",
            value: 88,
            max: 100,
        },

        icon: BookOpen,
        logo: "",
        website: "",

        highlights: [],
    },
];

export function formatScore(score) {
    if (!score || score.value == null) {
        return "";
    }

    if (score.type === "CGPA") {
        return `${score.value}/${score.max} CGPA`;
    }

    if (score.type === "Percentage") {
        return `${score.value}%`;
    }

    return String(score.value);
}

// Sort education from latest to oldest
export function getEducationTimeline() {
    return [...education].sort(
        (a, b) => b.startYear - a.startYear
    );
}