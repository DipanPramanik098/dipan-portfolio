import { useEffect, useState } from "react";

function useScrolled(threshold = 20) {
    const [isScrolled, setIsScrolled] = useState(
        () => window.scrollY > threshold
    );

    useEffect(() => {
        function handleScroll() {
            setIsScrolled(window.scrollY > threshold);
        }

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [threshold]);

    return isScrolled;
}

export default useScrolled;