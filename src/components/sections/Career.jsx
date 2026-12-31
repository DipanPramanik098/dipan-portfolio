import { lazy, Suspense } from "react";
import { hasExperience } from "../../data/experience";
import { hasAchievements } from "../../data/achievements";

// Keep the anchors mounted while the cards load so scroll tracking can find them.
const CareerContent = lazy(() => import("../common/CareerContent"));

export default function Career() {
  const sections = [
    { id: "experience", label: "Experience", visible: hasExperience() },
    { id: "achievements", label: "Achievements", visible: hasAchievements() },
  ].filter(section => section.visible);

  return sections.map(({ id, label }, index) => (
    <section key={id} id={id} aria-label={label}
      className={`section-padding scroll-mt-20 border-t border-default ${index ? "bg-surface" : "bg-background"}`}>
      <div className="container-custom">
        <Suspense fallback={<div className="mx-auto h-80 max-w-5xl rounded-3xl bg-card motion-safe:animate-pulse" />}>
          <CareerContent type={id} number={String(index + 6).padStart(2, "0")} />
        </Suspense>
      </div>
    </section>
  ));
}
