function SectionHeading({
  number,
  label,
  title,
  highlight,
  description,
  align = "center",
}) {
  const isCenter = align === "center";

  return (
    <div
      className={`
        mb-12
        md:mb-16
        ${isCenter ? "text-center" : "text-left"}
      `}
    >
      {/* Section Label */}
      {label && (
        <div
          className={`
            mb-4
            flex
            items-center
            gap-3
            ${isCenter ? "justify-center" : "justify-start"}
          `}
        >
          {/* Decorative Line */}
          <span aria-hidden="true" className="h-px w-8 bg-primary" />

          <span
            className="
              font-mono
              text-xs
              font-medium
              uppercase
              tracking-widest
              text-primary
              sm:text-sm
            "
          >
            {number && `${number} — `}
            {label}
          </span>

          {/* Decorative Line */}
          {isCenter && (
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
          )}
        </div>
      )}

      {/* Section Title */}
      <h2 className="section-title">
        {title}

        {highlight && (
          <>
            {" "}
            <span className="gradient-text">{highlight}</span>
          </>
        )}
      </h2>

      {/* Section Description */}
      {description && (
        <p
          className={`
            section-subtitle
            max-w-2xl
            leading-relaxed
            ${isCenter ? "mx-auto" : ""}
          `}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
