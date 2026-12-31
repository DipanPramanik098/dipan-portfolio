import { useEffect, useRef } from "react";

// One DOM transform per animation frame, without rerendering the page on scroll.
export default function ReadingProgress() {
  const bar = useRef(null);
  useEffect(() => {
    const element = bar.current;
    let frame;
    function paint() {
      frame = null;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
      element.style.transform = "scaleX(" + fraction + ")";
    }
    function schedule() {
      if (frame == null) frame = requestAnimationFrame(paint);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    paint();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div aria-hidden="true" ref={bar} style={{ transform: "scaleX(0)" }}
    className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-linear-to-r from-primary to-secondary" />;
}
