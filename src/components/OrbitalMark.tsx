"use client";

import { useEffect, useId, useState } from "react";

interface OrbitalMarkProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const ELLIPSE_CX = 120;
const ELLIPSE_CY = 56;
const ELLIPSE_RX = 92;
const ELLIPSE_RY = 15;
const PLANET_CX = 78;
const PLANET_CY = 56;
const PLANET_R = 23;
const TILT_DEG = -10;
const ORBIT_DURATION_MS = 7500;

/**
 * Mathematically pure elliptical orbital mark directly inspired by
 * Hover Brand Guidelines (BrandGuidelines_HOVER.pdf, pp. 6–7):
 * - True SVG elliptical arcs (C∞ smooth, zero Bézier kinks)
 * - Seamless depth-graded stroke with zero vertex seams
 * - Orthographic 3D circular orbit projection (natural sinusoidal ease at apsides)
 * - Frame-accurate front/back occlusion around the #A6A5A3 Hover orb
 */
export default function OrbitalMark({
  variant = "dark",
  size = "md",
  className = "",
}: OrbitalMarkProps) {
  const gradientId = useId();
  const [angle, setAngle] = useState(0.52);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;
    const startTime = performance.now();
    const initialAngle = 0.52;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const nextAngle =
        initialAngle +
        ((elapsed % ORBIT_DURATION_MS) / ORBIT_DURATION_MS) * Math.PI * 2;
      setAngle(nextAngle);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const strokeColor = variant === "dark" ? "#E7E7E3" : "#242324";
  const satelliteColor = variant === "dark" ? "#E7E7E3" : "#242324";

  const satX = ELLIPSE_CX + ELLIPSE_RX * Math.cos(angle);
  const satY = ELLIPSE_CY + ELLIPSE_RY * Math.sin(angle);
  const depthSin = Math.sin(angle); // -1 = farthest back, +1 = closest front
  const isFront = depthSin >= 0;
  const satRadius = 4.2 + depthSin * 0.7; // subtle 3D foreshortening (3.5 → 4.9)
  const satOpacity = isFront ? 1 : 0.72;

  const leftX = ELLIPSE_CX - ELLIPSE_RX;
  const rightX = ELLIPSE_CX + ELLIPSE_RX;

  const backArcPath = `M ${leftX} ${ELLIPSE_CY} A ${ELLIPSE_RX} ${ELLIPSE_RY} 0 0 1 ${rightX} ${ELLIPSE_CY}`;
  const frontArcPath = `M ${rightX} ${ELLIPSE_CY} A ${ELLIPSE_RX} ${ELLIPSE_RY} 0 0 1 ${leftX} ${ELLIPSE_CY}`;

  const dimensions =
    size === "sm"
      ? "w-16 h-8"
      : size === "lg"
      ? "w-60 h-28 md:w-72 md:h-36"
      : "w-32 h-16";

  return (
    <svg
      viewBox="0 0 240 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      className={`${dimensions} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1={ELLIPSE_CY - ELLIPSE_RY}
          x2="0"
          y2={ELLIPSE_CY + ELLIPSE_RY}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.38" />
          <stop offset="50%" stopColor={strokeColor} stopOpacity="0.65" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.88" />
        </linearGradient>
      </defs>

      <g transform={`rotate(${TILT_DEG} ${ELLIPSE_CX} ${ELLIPSE_CY})`}>
        {/* 1. Back half of true ellipse (behind planet) */}
        <path
          d={backArcPath}
          stroke={`url(#${gradientId})`}
          strokeWidth="1.2"
        />

        {/* 2. Satellite when passing BEHIND the planet */}
        {!isFront && (
          <circle
            cx={satX}
            cy={satY}
            r={satRadius}
            fill={satelliteColor}
            fillOpacity={satOpacity}
          />
        )}

        {/* 3. Core Hover Gray Orb (#A6A5A3) */}
        <circle cx={PLANET_CX} cy={PLANET_CY} r={PLANET_R} fill="#A6A5A3" />

        {/* 4. Front half of true ellipse (in front of planet) */}
        <path
          d={frontArcPath}
          stroke={`url(#${gradientId})`}
          strokeWidth="1.2"
        />

        {/* 5. Satellite when passing IN FRONT of the planet */}
        {isFront && (
          <circle
            cx={satX}
            cy={satY}
            r={satRadius}
            fill={satelliteColor}
            fillOpacity={satOpacity}
          />
        )}
      </g>
    </svg>
  );
}
