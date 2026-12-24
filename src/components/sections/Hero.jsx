import { motion as Motion, useReducedMotion } from "motion/react";

import { ArrowUpRight, Mail } from "lucide-react";

import { personal } from "../../data/personal";

import {
  heroContainer,
  heroFadeUp,
  profileReveal,
  scrollReveal,
} from "../../utils/animations";

import AvailabilityBadge from "../ui/AvailabilityBadge";
import Typewriter from "../ui/Typewriter";
import Button from "../ui/Button";
import ProfileImage from "../ui/ProfileImage";
import ScrollIndicator from "../ui/ScrollIndicator";

import HighlightedText from "../common/HighlightedText";
import SocialIcons from "../common/SocialIcons";

import "../../styles/hero.css";

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="
        relative
        flex
        min-h-[calc(100dvh-80px)]
        items-center
        overflow-hidden
        bg-background
        pt-12
        pb-8
        lg:pt-16
        lg:pb-10
      "
    >
      {/* Background Effects */}

      <div aria-hidden="true" className="hero-grid" />

      <div aria-hidden="true" className="hero-glow-primary" />

      <div aria-hidden="true" className="hero-glow-secondary" />

      {/* Main Container */}

      <div className="container-custom relative z-10">
        {/* Hero Grid */}

        <div
          className="
            grid
            grid-cols-1
            items-center
            gap-12
            lg:grid-cols-2
            lg:gap-16
          "
        >
          {/* Left - Hero Content */}

          <Motion.div
            variants={heroContainer}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Availability Badge */}

            {personal.availableForWork && (
              <Motion.div variants={heroFadeUp}>
                <AvailabilityBadge />
              </Motion.div>
            )}

            {/* Greeting */}

            <Motion.p
              variants={heroFadeUp}
              className="mt-6 font-mono text-lg text-secondary"
            >
              Hello, I'm
            </Motion.p>

            {/* Developer Name */}

            <Motion.h1
              variants={heroFadeUp}
              className="hero-title mt-4 text-heading"
            >
              {personal.firstName}{" "}
              <span className="hero-gradient-text">{personal.lastName}</span>
            </Motion.h1>

            {/* Animated Professional Roles */}

            <Motion.div variants={heroFadeUp}>
              <Typewriter words={personal.roles} />
            </Motion.div>

            {/* Professional Introduction */}

            <Motion.p
              variants={heroFadeUp}
              className="
                mx-auto
                mt-6
                max-w-xl
                text-base
                leading-8
                text-muted
                sm:text-lg
                lg:mx-0
              "
            >
              <HighlightedText content={personal.shortBio} />
            </Motion.p>

            {/* Call To Action Buttons */}

            <Motion.div
              variants={heroFadeUp}
              className="
                mt-8
                flex
                flex-col
                items-stretch
                justify-center
                gap-4
                sm:flex-row
                sm:items-center
                lg:justify-start
              "
            >
              <Button href="#projects" variant="primary" icon={ArrowUpRight}>
                View Projects
              </Button>

              <Button href="#contact" variant="outline" icon={Mail}>
                Get In Touch
              </Button>
            </Motion.div>

            {/* Social Media Icons */}

            <Motion.div variants={heroFadeUp}>
              <SocialIcons className="mt-8 justify-center lg:justify-start" />
            </Motion.div>
          </Motion.div>

          {/* Right - Profile Image */}

          <Motion.div
            variants={profileReveal}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            className="
              relative
              flex
              items-center
              justify-center
              py-6
            "
          >
            <ProfileImage />
          </Motion.div>
        </div>

        {/* Scroll Down Indicator */}

        <Motion.div
          variants={scrollReveal}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          className="mt-12 flex justify-center lg:mt-14"
        >
          <ScrollIndicator />
        </Motion.div>
      </div>
    </section>
  );
}

export default Hero;
