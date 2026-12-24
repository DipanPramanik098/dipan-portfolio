export const notes = {
    // Programming Languages
    java: [
        // {
        //     id: "java-01",
        //     chapter: 1,
        //     title: "Java Fundamentals",
        //     description: "Variables, Data Types and Operators",
        //     file: "/notes/java/java-fundamentals.pdf",
        //     language: "Bengali + English",
        //     updatedAt: "2026-12-24",
        // },

        // {
        //     id: "java-02",
        //     chapter: 2,
        //     title: "Object Oriented Programming",
        //     description: "Inheritance, Polymorphism and Abstraction",
        //     file: "/notes/java/java-oop.pdf",
        //     language: "Bengali + English",
        //     updatedAt: "2026-12-24",
        // },
    ],
    c: [],
    cpp: [],
    javascript: [],
    python: [],

    // Frontend Development
    html: [],
    css: [],
    react: [],
    tailwind: [],
    bootstrap: [],
    redux: [],
    vite: [],

    // Backend Development
    nodejs: [],
    express: [],
    mongoose: [],
    ejs: [],

    // Database & Caching
    mongodb: [],
    mysql: [],
    redis: [],

    // AI Engineering
    llm: [],
    groq: [],
    qdrant: [],
    "vector-database": [],

    // Developer Tools
    git: [],
    github: [],
    vscode: [],
    postman: [],
    npm: [],

    // Computer Science Fundamentals
    "data-structures": [],
    algorithms: [],
    oop: [],
    dbms: [],
    os: [],
    cn: [],
    coa: [],
    toc: [],
    "compiler-design": [],
    "digital-logic": [],

    // Mathematics & Aptitude
    "discrete-mathematics": [],
    "engineering-mathematics": [],
    aptitude: [],
};

// Get notes by skill ID
export function getNotesBySkill(skillId) {
    return notes[skillId] ?? [];
}