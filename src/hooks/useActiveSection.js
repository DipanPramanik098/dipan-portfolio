import { useEffect, useState } from "react";

function useActiveSection() {
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const sections = document.querySelectorAll("main section[id]");

        const navbarHeight = 80;

        let observer;

        function createObserver() {
            observer?.disconnect();

            const bottomMargin = Math.max(
                window.innerHeight - navbarHeight - 1,
                0
            );

            observer = new IntersectionObserver(
                (entries) => {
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

        window.addEventListener("resize", createObserver);

        return () => {
            observer?.disconnect();
            window.removeEventListener("resize", createObserver);
        };
    }, []);

    return activeSection;
}

export default useActiveSection;