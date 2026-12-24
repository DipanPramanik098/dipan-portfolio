const variants = {
  primary: `
    bg-primary
    text-background
    border-primary
    hover:shadow-lg
    hover:shadow-primary/25
  `,

  outline: `
    bg-transparent
    text-heading
    border-default
    hover:border-primary
    hover:text-primary
    hover:bg-primary/5
  `,
};

function Button({
  children,
  href,
  icon: Icon,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  const Component = href ? "a" : "button";

  return (
    <Component
      {...(href ? { href } : { type })}
      className={`
        group
        inline-flex
        items-center
        justify-center
        gap-2.5
        rounded-xl
        border
        px-6
        py-3.5
        text-sm
        font-semibold
        transition-all
        duration-300
        ease-out
        motion-safe:hover:-translate-y-1
        motion-safe:active:scale-95
        sm:text-base
        ${variants[variant] ?? variants.primary}
        ${className}
      `}
      {...props}
    >
      {/* Button Text */}
      {children}

      {/* Optional Icon */}
      {Icon && (
        <Icon
          size={19}
          aria-hidden="true"
          className="
            transition-transform
            duration-300
            motion-safe:group-hover:translate-x-1
          "
        />
      )}
    </Component>
  );
}

export default Button;
