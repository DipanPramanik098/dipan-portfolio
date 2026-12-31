import { lazy, Suspense } from "react";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";

const EducationTimeline = lazy(() => import("../common/EducationTimeline"));

export default function Education() {
  return (
    <section id="education" aria-label="Education" className="section-padding scroll-mt-20 border-t border-default bg-surface">
      <div className="container-custom">
        <Reveal>
          <SectionHeading number="05" label="Education" title="Academic" highlight="Journey" />
        </Reveal>
        <Suspense fallback={<div className="mx-auto h-96 max-w-5xl rounded-2xl bg-card motion-safe:animate-pulse" />}>
          <EducationTimeline />
        </Suspense>
      </div>
    </section>
  );
}
