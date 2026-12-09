import type { ReactNode } from "react";

interface SectionHeadingProps {
  primary: string;
  secondary?: string;
  theme?: "light" | "dark";
  meta?: ReactNode;
  className?: string;
}

/**
 * Official Hover Brand Guidelines dot-notation heading
 * (e.g. `work.selected`, `craft.disciplines`, `about.profile`).
 */
export default function SectionHeading({
  primary,
  secondary,
  theme = "light",
  meta,
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b ${
        isDark ? "border-hover-bone/15" : "border-hover-ink/15"
      } ${className}`}
    >
      <h2 className="font-display font-semibold tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl leading-none">
        <span className={isDark ? "text-hover-bone" : "text-hover-ink"}>
          {primary}
        </span>
        <span className="text-hover-gray">.</span>
        {secondary && (
          <span className="text-hover-gray font-normal">{secondary}</span>
        )}
      </h2>
      {meta && (
        <div
          className={`font-mono text-xs uppercase tracking-[0.14em] ${
            isDark ? "text-hover-gray" : "text-hover-muted"
          }`}
        >
          {meta}
        </div>
      )}
    </div>
  );
}
