import SectionHeading from "../common/SectionHeading";
import HighlightedText from "../common/HighlightedText";
import PersonalInfo from "../common/PersonalInfo";

import InterestCard from "../ui/InterestCard";

import { personal } from "../../data/personal";
import { interests } from "../../data/interests";
import CurrentlyLearning from "../common/CurrentlyLearning";
import Statistics from "../common/Statistics";
import IntroVideoButton from "../ui/IntroVideoButton";
import Reveal from "../common/Reveal";

function About({ stats }) {
  return (
    <section
      id="about"
      className="
        section-padding
        relative
        overflow-hidden
        border-t
        border-default
        bg-surface
      "
    >
      <div className="container-custom">
        {/* Section Heading */}

        <Reveal>
          <SectionHeading
            number="01"
            label="Introduction"
            title="About"
            highlight="Me"
            description="Get to know the developer behind the code."
          />
        </Reveal>

        {/* Main Content Grid */}

        <div
          className="
            grid
grid-cols-1
items-start
gap-12
lg:grid-cols-2
lg:gap-12
xl:gap-16
          "
        >
          {/* Left - Personal Introduction */}
          <Reveal direction="left" className="min-w-0">
            {/* Introduction Heading */}

            <div className="mb-6 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="
        h-8
        w-1
        rounded-full
        bg-linear-to-b
        from-primary
        to-secondary
      "
              />

              <h3
                className="
        font-heading
        text-2xl
        font-bold
        text-heading
        sm:text-3xl
      "
              >
                Who I Am
              </h3>
            </div>

            {/* About Paragraphs */}

            <div className="space-y-5">
              {personal.about.map((paragraph) => (
                <p
                  key={paragraph.id}
                  className="
          text-base
          leading-8
          text-muted
          md:text-lg
          md:leading-8
        "
                >
                  <HighlightedText content={paragraph.content} />
                </p>
              ))}
            </div>
            {/* Currently Learning */}

            <CurrentlyLearning />

            {/* Introduction Video */}

            <IntroVideoButton />
          </Reveal>
          {/* Right - Developer Interests */}

          <div className="min-w-0">
            {/* Interest Heading */}

            <div className="mb-6 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="
        h-8
        w-1
        rounded-full
        bg-linear-to-b
        from-primary
        to-secondary
      "
              />

              <h3
                className="
        font-heading
        text-2xl
        font-bold
        text-heading
        sm:text-3xl
      "
              >
                What I Do
              </h3>
            </div>

            {/* Developer Interest Grid */}

            <div
              className="
      grid
      grid-cols-1
      gap-4
      sm:grid-cols-2
    "
            >
              {interests.map((interest, index) => (
                <Reveal
                  key={interest.id}
                  direction="up"
                  delay={index * 0.1}
                  className="h-full"
                >
                  <InterestCard interest={interest} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        {/* Personal Information Grid */}

        <Reveal direction="up" className="mt-12 md:mt-16">
          <PersonalInfo />
        </Reveal>

        {/* Dynamic Statistics */}

        <Reveal direction="up" className="mt-10 md:mt-12">
          <Statistics
            repositories={stats.github?.data?.repositories}
            problemsSolved={stats.leetcode?.data?.counts?.All}
          />
        </Reveal>
      </div>
    </section>
  );
}

export default About;
