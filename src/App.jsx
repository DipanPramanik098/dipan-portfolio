import useTheme from "./hooks/useTheme";
import ThemeToggle from "./components/ui/ThemeToggle";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      {/* Theme Toggle Button */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>

      {/* Theme Testing Card */}
      <div className="w-full max-w-2xl rounded-2xl border border-default bg-card p-8 text-center md:p-12">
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
    </main>
  );
}

export default App;
