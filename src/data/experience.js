export const experiences = [
    {
        id: "edunet-frontend-2025",
        company: "Edunet Foundation",
        role: "Front End Web Development Intern",
        type: "Internship",
        location: "",
        workMode: "",
        startDate: "2025-08",
        endDate: "2025-09",
        logo: "",
        website: "",
        description: "Built role-based dashboards during a six-week internship with Edunet Foundation and AICTE.",
        responsibilities: [
            "Created dashboard views for different user roles.",
            "Used React Context to share authentication state across components.",
            "Persisted application state across page reloads with localStorage.",
        ],
        achievements: [],
        techStack: ["React.js", "JavaScript"],
        certificate: "",
    },
    /*
    {
      id: "company-name-sde",
  
      company: "Company Name",
      role: "Software Development Engineer",
  
      type: "Full-time",
      location: "Kolkata, India",
      workMode: "Hybrid",
  
      startDate: "2027-07",
      endDate: null,
  
      logo: "",
      website: "",
  
      description: "",
  
      responsibilities: [],
  
      achievements: [],
  
      techStack: [],
  
      certificate: "",
    },
    */
];

// Check experience availability
export function hasExperience() {
    return experiences.length > 0;
}

// Get experience timeline
export function getExperienceTimeline() {
    return [...experiences].sort(
        (a, b) => b.startDate.localeCompare(a.startDate)
    );
}

// Get current experiences
export function getCurrentExperiences() {
    return experiences.filter(
        (experience) => experience.endDate === null
    );
}