import useTheme from "./hooks/useTheme";
import Navbar from "./components/layout/Navbar";
import { navigationLinks } from "./data/navigation";

function App() {
  const { theme, toggleTheme } = useTheme();

  const temporarySections = navigationLinks.filter(
    (link) => link.visible && link.id !== "home",
  );

  return (
    <>
      {/* Navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Content */}
      <main>
        {/* Home Section */}
        <section
          id="home"
          className="
            flex
            min-h-[calc(100dvh-80px)]
            items-center
            justify-center
            bg-background
            px-4
          "
        >
          {/* Temporary Testing Card */}
          <div
            className="
              w-full
              max-w-2xl
              rounded-2xl
              border
              border-default
              bg-card
              p-8
              text-center
              md:p-12
            "
          >
            <p className="font-mono text-sm text-secondary">Hello World! 👋</p>

            <h1 className="mt-4 font-heading text-4xl font-bold text-heading md:text-6xl">
              Dipan <span className="text-primary">Pramanik</span>
            </h1>

            <p className="mt-4 text-lg text-body">
              Full Stack Developer | Problem Solver
            </p>

            <p className="mt-6 font-mono text-sm text-muted">
              Multithreading my thoughts — still no deadlocks.
            </p>

            <div className="mt-8 rounded-xl bg-surface p-4">
              <p className="text-primary">Building my personal portfolio 🚀</p>
            </div>
          </div>
        </section>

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
              ${index % 2 === 0 ? "bg-surface" : "bg-background"}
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
