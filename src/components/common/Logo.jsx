import { personal } from "../../data/personal";

function Logo({ onClick }) {
  const initials = `${personal.firstName[0]}${personal.lastName[0]}`;

  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label={`<${initials} /> ${personal.firstName} ${personal.lastName} - Home`}
      className="
        group
        inline-flex
        items-center
        font-mono
        text-2xl
        font-bold
        tracking-tight
        transition-transform
        duration-300
        hover:scale-105
        md:text-3xl
      "
    >
      <span className="text-primary">&lt;</span>

      <span
        className="
          text-heading
          transition-colors
          duration-300
          group-hover:text-secondary
        "
      >
        {initials}
      </span>

      <span className="ml-1 text-primary">/&gt;</span>
    </a>
  );
}

export default Logo;
