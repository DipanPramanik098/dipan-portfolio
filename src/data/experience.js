export const experiences = [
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