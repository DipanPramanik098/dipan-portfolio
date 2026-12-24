import { navigationLinks } from "../../data/navigation";

function NavLinks({ activeSection }) {
  const visibleLinks = navigationLinks.filter((link) => link.visible);

  return (
    <ul className="hidden items-center gap-6 xl:flex">
      {visibleLinks.map((link) => {
        const isActive = activeSection === link.id;

        return (
          <li key={link.id}>
            <a
              href={link.href}
              aria-current={isActive ? "location" : undefined}
              className={`
                group
                relative
                inline-block
                py-2
                text-sm
                font-medium
                transition-colors
                duration-300
                hover:text-primary
                focus-visible:text-primary
                ${isActive ? "text-primary" : "text-body"}
              `}
            >
              {link.label}

              {/* Animated Active Indicator */}
              <span
                aria-hidden="true"
                className={`
                  absolute
                  bottom-0
                  left-0
                  h-0.5
                  w-full
                  origin-center
                  rounded-full
                  bg-primary
                  transition-transform
                  duration-300
                  ease-out
                  group-hover:scale-x-100
                  group-focus-visible:scale-x-100
                  ${isActive ? "scale-x-100" : "scale-x-0"}
                `}
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default NavLinks;
