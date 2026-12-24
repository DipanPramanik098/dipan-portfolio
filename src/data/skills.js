import {
    FaJava,
    FaPython,
    FaJs,
    FaHtml5,
    FaCss3Alt,
    FaReact,
    FaBootstrap,
    FaNodeJs,
    FaGitAlt,
    FaGithub,
    FaNpm,
} from "react-icons/fa6";

import {
    SiC,
    SiCplusplus,
    SiTailwindcss,
    SiRedux,
    SiExpress,
    SiMongodb,
    SiMysql,
    SiRedis,
    SiMongoose,
    SiVite,
    SiEjs,
    SiPostman,
} from "react-icons/si";

import {
    Code2,
    Monitor,
    Server,
    Database,
    BrainCircuit,
    Wrench,
    Bot,
    Cpu,
    DatabaseZap,
    Network,
    CodeXml,
    BookOpen,
    Binary,
    GitBranch,
    Boxes,
    HardDrive,
    Globe,
    CircuitBoard,
    Workflow,
    FileCode,
    Calculator,
    Sigma,
    Brain,
} from "lucide-react";

export const skillCategories = [
    {
        id: "programming",
        title: "Programming Languages",
        icon: Code2,

        skills: [
            {
                id: "java",
                name: "Java",
                icon: FaJava,
                color: "#F89820",
                status: "Practicing",
                notes: [],
            },

            {
                id: "c",
                name: "C",
                icon: SiC,
                color: "#A8B9CC",
                status: "Practicing",
                notes: [],
            },

            {
                id: "cpp",
                name: "C++",
                icon: SiCplusplus,
                color: "#00599C",
                status: "Practicing",
                notes: [],
            },

            {
                id: "javascript",
                name: "JavaScript",
                icon: FaJs,
                color: "#F7DF1E",
                status: "Practicing",
                notes: [],
            },

            {
                id: "python",
                name: "Python",
                icon: FaPython,
                color: "#3776AB",
                status: "Learning",
                notes: [],
            },
        ],
    },
    {
        id: "frontend",
        title: "Frontend Development",
        icon: Monitor,

        skills: [
            {
                id: "html",
                name: "HTML5",
                icon: FaHtml5,
                color: "#E34F26",
                status: "Proficient",
            },

            {
                id: "css",
                name: "CSS3",
                icon: FaCss3Alt,
                color: "#1572B6",
                status: "Proficient",
            },

            {
                id: "react",
                name: "React.js",
                icon: FaReact,
                color: "#61DAFB",
                status: "Practicing",
            },

            {
                id: "tailwind",
                name: "Tailwind CSS",
                icon: SiTailwindcss,
                color: "#06B6D4",
                status: "Practicing",
            },

            {
                id: "bootstrap",
                name: "Bootstrap",
                icon: FaBootstrap,
                color: "#7952B3",
                status: "Practicing",
            },

            {
                id: "redux",
                name: "Redux",
                icon: SiRedux,
                color: "#764ABC",
                status: "Practicing",
            },

            {
                id: "vite",
                name: "Vite",
                icon: SiVite,
                color: "#646CFF",
                status: "Practicing",
            },
        ],
    },
    {
        id: "backend",
        title: "Backend Development",
        icon: Server,

        skills: [
            {
                id: "nodejs",
                name: "Node.js",
                icon: FaNodeJs,
                color: "#339933",
                status: "Practicing",
            },

            {
                id: "express",
                name: "Express.js",
                icon: SiExpress,
                color: "var(--text-heading)",
                status: "Practicing",
            },

            {
                id: "mongoose",
                name: "Mongoose",
                icon: SiMongoose,
                color: "#880000",
                status: "Practicing",
            },

            {
                id: "ejs",
                name: "EJS",
                icon: SiEjs,
                color: "#B4CA65",
                status: "Practicing",
            },
        ],
    },
    {
        id: "database",
        title: "Database & Caching",
        icon: Database,

        skills: [
            {
                id: "mongodb",
                name: "MongoDB",
                icon: SiMongodb,
                color: "#47A248",
                status: "Practicing",
            },

            {
                id: "mysql",
                name: "MySQL",
                icon: SiMysql,
                color: "#4479A1",
                status: "Practicing",
            },

            {
                id: "redis",
                name: "Redis",
                icon: SiRedis,
                color: "#FF4438",
                status: "Learning",
            },
        ],
    },
    {
        id: "ai-engineering",
        title: "AI Engineering",
        icon: BrainCircuit,

        skills: [
            {
                id: "llm",
                name: "Large Language Models",
                icon: Bot,
                color: "#A78BFA",
                status: "Learning",
            },

            {
                id: "groq",
                name: "Groq API",
                icon: Cpu,
                color: "#F55036",
                status: "Learning",
            },

            {
                id: "qdrant",
                name: "Qdrant",
                icon: DatabaseZap,
                color: "#DC244C",
                status: "Learning",
            },

            {
                id: "vector-database",
                name: "Vector Databases",
                icon: Network,
                color: "#22D3EE",
                status: "Learning",
            },
        ],
    },
    {
        id: "developer-tools",
        title: "Developer Tools",
        icon: Wrench,

        skills: [
            {
                id: "git",
                name: "Git",
                icon: FaGitAlt,
                color: "#F05032",
                status: "Practicing",
            },

            {
                id: "github",
                name: "GitHub",
                icon: FaGithub,
                color: "var(--text-heading)",
                status: "Practicing",
            },

            {
                id: "vscode",
                name: "VS Code",
                icon: CodeXml,
                color: "#007ACC",
                status: "Practicing",
            },

            {
                id: "postman",
                name: "Postman",
                icon: SiPostman,
                color: "#FF6C37",
                status: "Practicing",
            },

            {
                id: "npm",
                name: "npm",
                icon: FaNpm,
                color: "#CB3837",
                status: "Practicing",
            },
        ],
    },
    {
        id: "cs-fundamentals",
        title: "Computer Science Fundamentals",
        icon: BookOpen,

        skills: [
            {
                id: "data-structures",
                name: "Data Structures",
                icon: GitBranch,
                color: "#22C55E",
                status: "Practicing",
            },

            {
                id: "algorithms",
                name: "Algorithms",
                icon: Workflow,
                color: "#8B5CF6",
                status: "Practicing",
            },

            {
                id: "oop",
                name: "Object Oriented Programming",
                icon: Boxes,
                color: "#F97316",
                status: "Practicing",
            },

            {
                id: "dbms",
                name: "DBMS",
                icon: Database,
                color: "#3B82F6",
                status: "Practicing",
            },

            {
                id: "os",
                name: "Operating Systems",
                icon: HardDrive,
                color: "#06B6D4",
                status: "Practicing",
            },

            {
                id: "cn",
                name: "Computer Networks",
                icon: Globe,
                color: "#10B981",
                status: "Practicing",
            },

            {
                id: "coa",
                name: "Computer Organization & Architecture",
                icon: Cpu,
                color: "#EF4444",
                status: "Learning",
            },

            {
                id: "toc",
                name: "Theory of Computation",
                icon: Network,
                color: "#A855F7",
                status: "Learning",
            },

            {
                id: "compiler-design",
                name: "Compiler Design",
                icon: FileCode,
                color: "#F59E0B",
                status: "Learning",
            },

            {
                id: "digital-logic",
                name: "Digital Logic",
                icon: CircuitBoard,
                color: "#14B8A6",
                status: "Learning",
            },
        ],
    },
    {
        id: "mathematics",
        title: "Mathematics & Aptitude",
        icon: Calculator,

        skills: [
            {
                id: "discrete-mathematics",
                name: "Discrete Mathematics",
                icon: Binary,
                color: "#8B5CF6",
                status: "Learning",
            },

            {
                id: "engineering-mathematics",
                name: "Engineering Mathematics",
                icon: Sigma,
                color: "#0EA5E9",
                status: "Learning",
            },

            {
                id: "aptitude",
                name: "General Aptitude",
                icon: Brain,
                color: "#F97316",
                status: "Practicing",
            },
        ],
    },
];