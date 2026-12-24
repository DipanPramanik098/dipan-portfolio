import { useEffect } from "react";

function useScrollLock(isLocked) {
    useEffect(() => {
        if (!isLocked) return;

        // Save previous overflow values
        const previousBodyOverflow = document.body.style.overflow;

        const previousHtmlOverflow =
            document.documentElement.style.overflow;

        // Disable background scrolling
        document.body.style.overflow = "hidden";

        document.documentElement.style.overflow = "hidden";

        // Restore previous styles
        return () => {
            document.body.style.overflow = previousBodyOverflow;

            document.documentElement.style.overflow =
                previousHtmlOverflow;
        };
    }, [isLocked]);
}

export default useScrollLock;