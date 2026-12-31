import { ArrowUp } from "lucide-react";
import { personal } from "../../data/personal";
import Logo from "../common/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-default bg-surface">
      <div className="container-custom flex flex-wrap items-center justify-between gap-5 py-8">
        <Logo />
        <p className="order-last w-full text-center text-sm text-body sm:order-none sm:w-auto">
          © {new Date().getFullYear()} {personal.firstName} {personal.lastName}
        </p>
        <a href="#home" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-default bg-card px-4 text-sm font-medium text-body hover:text-primary">
          Back to top <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
