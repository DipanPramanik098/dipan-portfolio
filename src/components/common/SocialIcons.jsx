import { socialLinks } from "../../data/socialLinks";

function SocialIcons({ className = "" }) {
  const activeLinks = socialLinks.filter((social) => social.url?.trim());

  if (activeLinks.length === 0) {
    return null;
  }

  return (
    <div
      className={`
        flex
        flex-wrap
        items-center
        gap-3
        ${className}
      `}
    >
      {activeLinks.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit my ${social.name} profile`}
            className={`
              group
              relative
              flex
              size-11
              items-center
              justify-center
              rounded-full
              border
              border-default
              bg-card
              text-muted
              transition-all
              duration-300
              ease-out
              hover:border-primary/50
              hover:shadow-lg
              hover:shadow-primary/10
              motion-safe:hover:-translate-y-1
              motion-safe:active:scale-95
              ${social.color}
            `}
          >
            {/* Social Media Icon */}
            <Icon
              size={20}
              aria-hidden="true"
              className="
                transition-transform
                duration-300
                motion-safe:group-hover:scale-110
              "
            />

            {/* Tooltip */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                bottom-full
                left-1/2
                mb-3
                -translate-x-1/2
                translate-y-2
                whitespace-nowrap
                rounded-lg
                border
                border-default
                bg-card
                px-3
                py-1.5
                text-xs
                font-medium
                text-heading
                opacity-0
                shadow-lg
                transition-all
                duration-200
                group-hover:translate-y-0
                group-hover:opacity-100
                group-focus-visible:translate-y-0
                group-focus-visible:opacity-100
              "
            >
              {social.name}
            </span>
          </a>
        );
      })}
    </div>
  );
}

export default SocialIcons;
