import useCountUp from "../../hooks/useCountUp";

function StatCard({ stat }) {
  const { label, value, icon: Icon, color, background } = stat;

  const { count, elementRef } = useCountUp(value, 1500);

  return (
    <div
      ref={elementRef}
      className="
        group
        relative
        flex
        flex-col
        items-center
        justify-center
        gap-4
        overflow-hidden
        rounded-2xl
        border
        border-default
        bg-card
        px-5
        py-8
        text-center
        transition-all
        duration-300
        hover:border-primary/40
        hover:shadow-xl
        hover:shadow-primary/5
        motion-safe:hover:-translate-y-1
      "
    >
      {/* Background Glow */}

      <div
        aria-hidden="true"
        className={`
          pointer-events-none
          absolute
          -top-12
          -right-12
          size-32
          rounded-full
          blur-3xl
          ${background}
        `}
      />

      {/* Statistic Icon */}

      <div
        className={`
          relative
          flex
          size-14
          items-center
          justify-center
          rounded-2xl
          transition-transform
          duration-300
          motion-safe:group-hover:scale-110
          ${background}
          ${color}
        `}
      >
        <Icon size={27} strokeWidth={1.8} aria-hidden="true" />
      </div>

      {/* Animated Number */}

      <div
        className={`
          font-heading
          text-4xl
          font-bold
          tabular-nums
          md:text-5xl
          ${color}
        `}
      >
        <span aria-hidden="true">{count.toLocaleString("en-IN")}</span>

        <span className="sr-only">{value.toLocaleString("en-IN")}</span>
      </div>

      {/* Statistic Label */}

      <p className="text-sm font-medium text-muted md:text-base">{label}</p>
    </div>
  );
}

export default StatCard;
