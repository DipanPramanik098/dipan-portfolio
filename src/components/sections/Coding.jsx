import { lazy, Suspense } from "react";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import { hasCodingProfiles } from "../../data/codingProfiles";

const CodingPanels = lazy(() => import("./CodingPanels"));

export default function Coding({ stats, retry }) {
  if (!hasCodingProfiles()) return null;
  return (
    <section id="coding" aria-label="Coding activity" className="section-padding scroll-mt-20 border-t border-default bg-background">
      <div className="container-custom">
        <Reveal>
          <SectionHeading number="04" label="Practice & progress" title="Coding" highlight="Activity"
            description="A look at my public development and problem-solving activity." />
        </Reveal>
        <Suspense fallback={<div className="h-80 rounded-3xl bg-card motion-safe:animate-pulse" />}>
          <CodingPanels stats={stats} retry={retry} />
        </Suspense>
      </div>
    </section>
  );
}
