"use client";

interface OrbitalMarkProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Geometric satellite-in-orbit mark directly inspired by
 * Hover Brand Guidelines (BrandGuidelines_HOVER.pdf, pp. 6–7):
 * solid #A6A5A3 planet orb + tilted elliptical orbit + orbiting satellite dot.
 */
export default function OrbitalMark({
  variant = "dark",
  size = "md",
  className = "",
}: OrbitalMarkProps) {
  const strokeColor = variant === "dark" ? "#E7E7E3" : "#242324";
  const satelliteColor = variant === "dark" ? "#E7E7E3" : "#242324";

  const dimensions =
    size === "sm"
      ? "w-14 h-8"
      : size === "lg"
      ? "w-56 h-28 md:w-72 md:h-36"
      : "w-28 h-14";

  return (
    <svg
      viewBox="0 0 220 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} ${className}`}
      aria-hidden="true"
    >
      {/* Back half of elliptical orbit */}
      <path
        d="M 18 60 C 26 42, 168 20, 202 38"
        stroke={strokeColor}
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />

      {/* Core Hover Gray Orb (#A6A5A3) */}
      <circle cx="72" cy="52" r="24" fill="#A6A5A3" />

      {/* Front half of elliptical orbit */}
      <path
        d="M 202 38 C 210 56, 62 82, 18 60"
        stroke={strokeColor}
        strokeOpacity="0.7"
        strokeWidth="1.25"
      />

      {/* Orbiting satellite dot */}
      <circle r="4.5" fill={satelliteColor}>
        <animateMotion
          dur="9s"
          repeatCount="indefinite"
          path="M 18 60 C 26 42, 168 20, 202 38 C 210 56, 62 82, 18 60 Z"
        />
      </circle>
    </svg>
  );
}
