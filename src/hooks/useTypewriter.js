import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

function useTypewriter(
    words,
    typingSpeed = 90,
    deletingSpeed = 45,
    pauseDuration = 1800
) {
    const [wordIndex, setWordIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    const shouldReduceMotion = useReducedMotion();

    const currentWord = words[wordIndex] ?? "";

    useEffect(() => {
        if (shouldReduceMotion || words.length === 0) {
            return;
        }

        let timeout;

        // Typing completed
        if (!isDeleting && text === currentWord) {
            timeout = setTimeout(() => {
                setIsDeleting(true);
            }, pauseDuration);
        }

        // Deleting completed
        else if (isDeleting && text === "") {
            timeout = setTimeout(() => {
                setIsDeleting(false);

                setWordIndex((prev) =>
                    (prev + 1) % words.length
                );
            }, 300);
        }

        // Typing or deleting characters
        else {
            timeout = setTimeout(() => {
                setText(
                    isDeleting
                        ? currentWord.slice(0, text.length - 1)
                        : currentWord.slice(0, text.length + 1)
                );
            }, isDeleting ? deletingSpeed : typingSpeed);
        }

        // Cleanup
        return () => clearTimeout(timeout);

    }, [
        text,
        isDeleting,
        currentWord,
        words.length,
        typingSpeed,
        deletingSpeed,
        pauseDuration,
        shouldReduceMotion,
    ]);

    return shouldReduceMotion ? (words[0] ?? "") : text;
}

export default useTypewriter;