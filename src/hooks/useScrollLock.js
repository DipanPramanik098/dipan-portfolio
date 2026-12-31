import { useEffect } from "react";

function useScrollLock(isLocked) {
    useEffect(() => {
        if (!isLocked) return;

        // Lock only the viewport. Setting overflow on body too creates
        // a separate scroll container that pulls the sticky navbar offscreen.
        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        root.style.overflow = "hidden";

        return () => {
            root.style.overflow = previousOverflow;
        };
    }, [isLocked]);
}

export default useScrollLock;
