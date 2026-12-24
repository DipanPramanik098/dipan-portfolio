import {
    Laptop,
    CodeXml,
    BrainCircuit,
    Cpu,
} from "lucide-react";

export const interests = [
    {
        id: "development",

        title: "Mern Stack Development",

        description:
            "Building responsive web applications and scalable backend services with the MERN stack.",

        icon: Laptop,

        iconStyle: "bg-violet-500/10 text-primary",

        hoverStyle:
            "hover:border-violet-500/50 hover:shadow-violet-500/10",
    },

    {
        id: "problem-solving",

        title: "Problem Solving",

        description:
            "Strengthening algorithmic thinking through data structures and problem solving in Java.",

        icon: CodeXml,

        iconStyle: "bg-cyan-500/10 text-secondary",

        hoverStyle:
            "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    },

    {
        id: "ai-engineering",

        title: "AI Engineering",

        description:
            "Exploring large language models, vector databases and AI-powered applications.",

        icon: BrainCircuit,

        iconStyle: "bg-emerald-500/10 text-emerald-500",

        hoverStyle:
            "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    },

    {
        id: "computer-science",

        title: "Computer Science",

        description:
            "Building a strong foundation in operating systems, databases and computer networks.",

        icon: Cpu,

        iconStyle: "bg-amber-500/10 text-amber-500",

        hoverStyle:
            "hover:border-amber-500/50 hover:shadow-amber-500/10",
    },
];