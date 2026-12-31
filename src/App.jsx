import { lazy, Suspense } from "react";
import Coding from "./components/sections/Coding";
import Career from "./components/sections/Career";
import Education from "./components/sections/Education";
import useCoding from "./hooks/useCoding";
import useTheme from "./hooks/useTheme";

import Navbar from "./components/layout/Navbar";

import Hero from "./components/sections/Hero";
import ReadingProgress from "./components/layout/ReadingProgress";
import ErrorBoundary from "./components/common/ErrorBoundary";

const About = lazy(() => import("./components/sections/About"));
const Skills = lazy(() => import("./components/sections/Skills"));
const Projects = lazy(() => import("./components/sections/Projects"));

const Contact = lazy(() => import("./components/sections/Contact"));
const Footer = lazy(() => import("./components/layout/Footer"));

function App() {
  const { theme, toggleTheme } = useTheme();

  const { stats, retry } = useCoding();

  return (
    <>
      <a className="skip-content" href="#main-content">Skip to content</a>
      <ReadingProgress />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Content */}
      <main id="main-content" tabIndex={-1}>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <section id="about" aria-label="About" className="section-padding relative overflow-hidden border-t border-default bg-surface">
          <ErrorBoundary label="About">
            <Suspense fallback={<div role="status" className="container-custom min-h-screen text-muted">Loading introduction…</div>}>
              <About stats={stats} />
            </Suspense>
          </ErrorBoundary>
        </section>

        {/* Skills Section */}
        <section id="skills" aria-label="Skills" className="section-padding relative overflow-hidden border-t border-default bg-background">
          <ErrorBoundary label="Skills">
            <Suspense fallback={<div role="status" className="container-custom min-h-screen text-muted">Loading skills…</div>}>
              <Skills />
            </Suspense>
          </ErrorBoundary>
        </section>

        {/* Projects Section */}
        <section id="projects" aria-label="Projects" className="section-padding relative overflow-hidden border-t border-default bg-surface">
          <ErrorBoundary label="Projects">
            <Suspense fallback={<div role="status" className="container-custom min-h-screen text-muted">Loading projects…</div>}>
              <Projects />
            </Suspense>
          </ErrorBoundary>
        </section>

        <ErrorBoundary label="Coding activity"><Coding stats={stats} retry={retry} /></ErrorBoundary>
        <ErrorBoundary label="Education"><Education /></ErrorBoundary>
        <ErrorBoundary label="Career"><Career /></ErrorBoundary>

        <section id="contact" aria-label="Contact" className="section-padding border-t border-default bg-background">
          <Suspense fallback={<div className="container-custom h-96 rounded-3xl bg-card motion-safe:animate-pulse" />}>
            <ErrorBoundary label="Contact"><Contact /></ErrorBoundary>
          </Suspense>
        </section>
      </main>
      <Suspense fallback={null}>
        <ErrorBoundary label="Footer"><Footer /></ErrorBoundary>
      </Suspense>
    </>
  );
}

export default App;
