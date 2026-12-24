import {
    BrainCircuit,
    Network,
    GitBranch,
} from "lucide-react";

export const personal = {
    // Basic Information
    firstName: "Dipan",
    lastName: "Pramanik",

    // Professional Information
    title: "Full Stack Developer",

    roles: [
        "MERN Stack Developer",
        "Problem Solver",
        "AI Engineering Enthusiast",
        "DSA Enthusiast",
    ],

    // Personal Tagline
    tagline: "Multithreading my thoughts — still no deadlocks.",

    // Short Introduction
    shortBio: [
        {
            text: "I build full-stack web applications with the ",
        },
        {
            text: "MERN stack",
            highlight: "primary",
        },
        {
            text: ", solve algorithmic problems in ",
        },
        {
            text: "Java",
            highlight: "secondary",
        },
        {
            text: ", and explore ",
        },
        {
            text: "AI Engineering",
            highlight: "primary",
        },
        {
            text: " through hands-on projects.",
        },
    ],

    // About Me
    about: [
        {
            id: "introduction",

            content: [
                {
                    text: "I'm ",
                },
                {
                    text: "Dipan Pramanik",
                    highlight: "primary",
                },
                {
                    text: ", a Computer Science and Engineering enthusiast based in ",
                },
                {
                    text: "Kolkata, India",
                    highlight: "secondary",
                },
                {
                    text: ". My academic journey at Netaji Subhash Engineering College has shaped my interest in software development and computational problem-solving.",
                },
            ],
        },

        {
            id: "development",

            content: [
                {
                    text: "I enjoy building full-stack applications using the ",
                },
                {
                    text: "MERN Stack",
                    highlight: "primary",
                },
                {
                    text: " and strengthening my problem-solving skills through ",
                },
                {
                    text: "Data Structures and Algorithms in Java",
                    highlight: "secondary",
                },
                {
                    text: ". Projects like AlgoAdda and NextDestination have given me practical experience with backend development, authentication, and database design.",
                },
            ],
        },

        {
            id: "artificial-intelligence",

            content: [
                {
                    text: "My interest in artificial intelligence grew through my academic project on ",
                },
                {
                    text: "Brain Tumor MRI Classification",
                    highlight: "primary",
                },
                {
                    text: " using deep learning. I'm currently exploring ",
                },
                {
                    text: "AI Engineering",
                    highlight: "secondary",
                },
                {
                    text: ", large language models, and vector databases.",
                },
            ],
        },

        {
            id: "career-goal",

            content: [
                {
                    text: "My goal is to become a ",
                },
                {
                    text: "Software Engineer",
                    highlight: "primary",
                },
                {
                    text: " who builds reliable, scalable applications and solves meaningful problems through technology.",
                },
            ],
        },
    ],

    // Location
    location: {
        city: "Kolkata",
        state: "West Bengal",
        country: "India",
    },
    // Languages
    languages: [
        "Bengali",
        "English",
        "Hindi",
    ],
    // Contact Information
    email: "myselfdipan6@gmail.com",

    // Portfolio Assets
    profileImage: "/images/profile.webp",
    resume: "/resume/Dipan-Pramanik-Resume.pdf",
    // Introduction Video

    introVideo: {
        title: "Meet Dipan Pramanik",
        description: "A quick introduction to my journey as a developer.",

        // type: "local",
        type: "youtube",

        url: "https://youtu.be/9Ta1jXlBvO8?si=tEW-dQil4FXg3fa2",

        thumbnail: "",
    },

    // Availability
    availableForWork: true,

    // Currently Learning

    currentlyLearning: [
        {
            id: "advanced-dsa",
            name: "Advanced DSA",
            icon: GitBranch,
            color: "text-primary",
        },

        {
            id: "system-design",
            name: "System Design",
            icon: Network,
            color: "text-amber-500",
        },

        {
            id: "ai-engineering",
            name: "AI Engineering",
            icon: BrainCircuit,
            color: "text-emerald-500",
        },
    ],
};