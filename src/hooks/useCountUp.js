import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

function useCountUp(end, duration = 1500) {
    const [count, setCount] = useState(0);

    const elementRef = useRef(null);

    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        const element = elementRef.current;

        if (!element || shouldReduceMotion || duration <= 0) {
            return;
        }

        let animationFrame;
        let startTime;

        function animate(timestamp) {
            if (startTime === undefined) {
                startTime = timestamp;
            }

            const elapsed = timestamp - startTime;

            const progress = Math.min(elapsed / duration, 1);

            // Ease-out cubic
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentCount = Math.round(
                easedProgress * end
            );

            setCount(currentCount);

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (
                    entry.isIntersecting &&
                    entry.intersectionRatio >= 0.4
                ) {
                    animationFrame = requestAnimationFrame(animate);

                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.4,
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(animationFrame);
        };
    }, [end, duration, shouldReduceMotion]);

    return {
        count: shouldReduceMotion || duration <= 0 ? end : count,
        elementRef,
    };
}

export default useCountUp;