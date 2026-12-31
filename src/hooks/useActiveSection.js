import { useEffect, useState } from "react";

function useActiveSection() {
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const sections = document.querySelectorAll("main section[id]");

        const navbarHeight = 80;

        let observer;
        // The final section may be shorter than the available screen height.
        function atBottom() {
            return window.scrollY > 0 &&
                window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        }
        let wasAtBottom = false;
        function syncLastSection() {
            const bottom = atBottom();
            if (bottom) setActiveSection("contact");
            else if (wasAtBottom) createObserver();
            wasAtBottom = bottom;
        }

        function createObserver() {
            observer?.disconnect();

            const bottomMargin = Math.max(
                window.innerHeight - navbarHeight - 1,
                0
            );

            observer = new IntersectionObserver(
                (entries) => {
                    if (atBottom()) return setActiveSection("contact");
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            setActiveSection(entry.target.id);
                        }
                    });
                },
                {
                    root: null,
                    rootMargin: `-${navbarHeight}px 0px -${bottomMargin}px 0px`,
                    threshold: 0,
                }
            );

            sections.forEach((section) => {
                observer.observe(section);
            });
        }

        createObserver();

        window.addEventListener("scroll", syncLastSection, { passive: true });
        window.addEventListener("resize", createObserver);

        return () => {
            observer?.disconnect();
            window.removeEventListener("scroll", syncLastSection);
            window.removeEventListener("resize", createObserver);
        };
    }, []);

    return activeSection;
}

export default useActiveSection;