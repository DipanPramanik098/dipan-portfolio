import { lazy, Suspense } from "react";
import Coding from "./components/sections/Coding";
import Career from "./components/sections/Career";
import Education from "./components/sections/Education";
import useCoding from "./hooks/useCoding";
import useTheme from "./hooks/useTheme";

import Navbar from "./components/layout/Navbar";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";

const Contact = lazy(() => import("./components/sections/Contact"));
const Footer = lazy(() => import("./components/layout/Footer"));

function App() {
  const { theme, toggleTheme } = useTheme();

  const { stats, retry } = useCoding();

  return (
    <>
      {/* Navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About stats={stats} />

        {/* Skills Section */}
        <Skills />

        {/* Projects Section */}
        <Projects />

        <Coding stats={stats} retry={retry} />
        <Education />
        <Career />

        <section id="contact" aria-label="Contact" className="section-padding border-t border-default bg-background">
          <Suspense fallback={<div className="container-custom h-96 rounded-3xl bg-card motion-safe:animate-pulse" />}>
            <Contact />
          </Suspense>
        </section>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
