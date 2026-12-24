import useTheme from "./hooks/useTheme";

import Navbar from "./components/layout/Navbar";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";

import { navigationLinks } from "./data/navigation";

const completedSections = ["home", "about"];

function App() {
  const { theme, toggleTheme } = useTheme();

  const temporarySections = navigationLinks.filter(
    (link) => link.visible && !completedSections.includes(link.id),
  );

  return (
    <>
      {/* Navbar */}

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Content */}

      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Temporary Sections */}

        {temporarySections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className={`
              flex
              min-h-screen
              items-center
              justify-center
              border-t
              border-default
              ${index % 2 === 0 ? "bg-background" : "bg-surface"}
            `}
          >
            <h2 className="section-title">{section.label}</h2>
          </section>
        ))}
      </main>
    </>
  );
}

export default App;
