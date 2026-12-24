export const projects = [
    {
        // Basic Information
        id: "algoadda",
        title: "AlgoAdda",
        category: "Full Stack",

        // Project Status
        status: "In Progress",
        featured: true,

        // Description
        shortDescription:
            "A full-stack coding platform for practicing data structures and algorithms.",

        description: [
            "AlgoAdda is a coding platform designed to help developers improve their problem-solving skills.",

            "The project uses the MERN stack with Redis and integrates Judge0 for code execution.",
        ],

        // Project Assets
        thumbnail: "",

        screenshots: [
            // {
            //     image: "/projects/algoadda/home.webp",
            //     alt: "AlgoAdda Home Page",
            // },
            // {
            //     image: "/projects/algoadda/editor.webp",
            //     alt: "AlgoAdda Code Editor",
            // },
        ],

        // Technology Stack
        techStack: [
            "React.js",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Redis",
            "JWT",
            "Judge0",
        ],

        // Project Features
        features: [
            "User authentication and authorization",
            "Role-based access control",
            "Coding problem management",
            "Code execution using Judge0",
            "Submission tracking",
        ],

        // Project Links
        links: {
            github: "",
            live: "",
            demo: "",
        },

        // Development Journey
        challenges: [],

        // Planned Improvements
        futureImprovements: [],

        // Project Timeline
        startDate: "",
        endDate: "",
    },
    {
        id: "nextdestination",
        title: "NextDestination",
        category: "Full Stack",

        status: "In Progress",
        featured: true,

        shortDescription:
            "A full-stack accommodation listing platform for discovering and managing travel stays.",

        description: [
            "NextDestination is a travel accommodation platform where users can explore property listings.",

            "The application follows a server-side rendering approach using Node.js, Express.js, EJS and MongoDB.",
        ],

        thumbnail: "",
        screenshots: [],

        techStack: [
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "EJS",
            "Bootstrap",
            "JavaScript",
        ],

        features: [
            "Property listing management",
            "Create, read, update and delete listings",
            "Responsive listing cards",
            "Dynamic server-side rendering",
            "MongoDB database integration",
        ],

        links: {
            github: "",
            live: "",
            demo: "",
        },

        challenges: [],
        futureImprovements: [],

        startDate: "",
        endDate: "",
    },
    {
        id: "brain-tumor-classification",
        title: "Brain Tumor MRI Classification",
        category: "AI/ML",

        status: "In Progress",
        featured: true,

        shortDescription:
            "A deep learning project for classifying brain MRI images using MobileNetV2 and transfer learning.",

        description: [
            "An academic machine learning project that explores automated classification of brain MRI images.",

            "The model uses transfer learning with MobileNetV2 to classify images into glioma, meningioma, pituitary tumor and no tumor categories.",

            "This project is intended for educational and research purposes.",
        ],

        thumbnail: "",
        screenshots: [],

        techStack: [
            "Python",
            "TensorFlow",
            "Keras",
            "MobileNetV2",
            "Flask",
            "NumPy",
        ],

        features: [
            "MRI image upload",
            "Four-class image classification",
            "Transfer learning",
            "Prediction confidence display",
            "Model performance evaluation",
            "Web-based prediction interface",
        ],

        links: {
            github: "",
            live: "",
            demo: "",
        },

        challenges: [],

        futureImprovements: [
            "Grad-CAM visualization",
            "Further model evaluation",
        ],

        startDate: "",
        endDate: "",
    },
    {
        id: "shopglow",
        title: "ShopGlow",
        category: "Frontend",

        status: "Completed",
        featured: false,

        shortDescription:
            "A responsive e-commerce frontend with product discovery and shopping cart functionality.",

        description: [
            "ShopGlow is an e-commerce interface built using HTML, CSS and vanilla JavaScript.",

            "The project demonstrates DOM manipulation, client-side state management and responsive web design.",
        ],

        thumbnail: "",
        screenshots: [],

        techStack: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Vite",
            "LocalStorage",
        ],

        features: [
            "Product search",
            "Product filtering",
            "Shopping cart",
            "Wishlist management",
            "LocalStorage persistence",
            "Responsive design",
        ],

        links: {
            github: "",
            live: "",
            demo: "",
        },

        challenges: [],
        futureImprovements: [],

        startDate: "",
        endDate: "",
    },
    {
        id: "personal-portfolio",
        title: "Personal Portfolio",
        category: "Frontend",

        status: "In Progress",
        featured: false,

        shortDescription:
            "A personal developer portfolio showcasing my skills, projects and learning journey.",

        description: [
            "A data-driven personal portfolio built using React and Tailwind CSS.",

            "The project focuses on reusable components, maintainable architecture and accessible user interfaces.",
        ],

        thumbnail: "",
        screenshots: [],

        techStack: [
            "React.js",
            "JavaScript",
            "Tailwind CSS",
            "Vite",
            "Lucide React",
            "React Icons",
        ],

        features: [
            "Dark and light themes",
            "Persistent theme preferences",
            "Custom design system",
            "Centralized content management",
            "Reusable React components",
        ],

        links: {
            github: "https://github.com/DipanPramanik098/dipan-portfolio",
            live: "",
            demo: "",
        },

        challenges: [],

        futureImprovements: [
            "Live GitHub statistics",
            "LeetCode contest tracking",
            "Downloadable study resources",
            "Project details pages",
        ],

        startDate: "2026-12-23",
        endDate: "",
    },

];

// Get featured projects
export function getFeaturedProjects() {
    return projects.filter((project) => project.featured);
}

// Get project by ID
export function getProjectById(id) {
    return projects.find((project) => project.id === id);
}

// Get unique project categories
export function getProjectCategories() {
    return ["All", ...new Set(projects.map((project) => project.category))];
}

// Get projects by category
export function getProjectsByCategory(category) {
    if (category === "All") {
        return projects;
    }

    return projects.filter(
        (project) => project.category === category
    );
}