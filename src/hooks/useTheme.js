import { useState, useEffect } from "react";

function useTheme() {
    // Initialize theme
    const [theme, setTheme] = useState(() => {
        try {
            const savedTheme = localStorage.getItem("theme");

            return savedTheme === "light" ? "light" : "dark";
        } catch {
            return "dark";
        }
    });

    // Apply and save theme
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);

        try {
            localStorage.setItem("theme", theme);
        } catch {
            // Theme still works if storage is unavailable
        }
    }, [theme]);

    // Toggle theme
    const toggleTheme = () => {
        setTheme((prevTheme) =>
            prevTheme === "dark" ? "light" : "dark"
        );
    };

    return { theme, toggleTheme };
}

export default useTheme;