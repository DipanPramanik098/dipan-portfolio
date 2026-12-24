function InterestCard({ interest }) {
  const { title, description, icon: Icon, iconStyle, hoverStyle } = interest;

  return (
    <article
      className={`
        group
        relative
        h-full
        overflow-hidden
        rounded-2xl
        border
        border-default
        bg-card
        p-5
        transition-all
        duration-300
        ease-out
        hover:shadow-xl
        motion-safe:hover:-translate-y-1
        xl:p-6
        ${hoverStyle}
      `}
    >
      {/* Icon Container */}

      <div
        className={`
          mb-5
          flex
          size-12
          items-center
          justify-center
          rounded-xl
          transition-transform
          duration-300
          motion-safe:group-hover:scale-110
          ${iconStyle}
        `}
      >
        <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
      </div>

      {/* Card Title */}

      <h4
        className="
          mb-3
          font-heading
          text-base
          font-bold
          leading-snug
          text-heading
          xl:text-lg
        "
      >
        {title}
      </h4>

      {/* Card Description */}

      <p
        className="
          text-sm
          leading-6
          text-muted
        "
      >
        {description}
      </p>
    </article>
  );
}

export default InterestCard;
