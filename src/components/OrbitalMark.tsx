"use client";

import { useEffect, useId, useRef } from "react";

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
const INITIAL_ANGLE = 0.52;

/**
 * Mathematically pure elliptical orbital mark directly inspired by
 * Hover Brand Guidelines (BrandGuidelines_HOVER.pdf, pp. 6–7):
 * - True SVG elliptical arcs (C∞ smooth, zero Bézier kinks)
 * - Seamless depth-graded stroke with zero vertex seams
 * - Orthographic 3D circular orbit projection with front/back occlusion
 * - Direct SVG ref mutation inside rAF (zero React re-renders/frame)
 * - Pauses automatically when offscreen, tab hidden, or prefers-reduced-motion
 */
export default function OrbitalMark({
  variant = "dark",
  size = "md",
  className = "",
}: OrbitalMarkProps) {
  const gradientId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const backSatRef = useRef<SVGCircleElement>(null);
  const frontSatRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const backSat = backSatRef.current;
    const frontSat = frontSatRef.current;
    if (!svg || !backSat || !frontSat) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let accumulatedMs = 0;
    let lastNow = performance.now();

    const applyAngle = (angle: number) => {
      const satX = ELLIPSE_CX + ELLIPSE_RX * Math.cos(angle);
      const satY = ELLIPSE_CY + ELLIPSE_RY * Math.sin(angle);
      const depthSin = Math.sin(angle);
      const isFront = depthSin >= 0;
      const satRadius = 4.2 + depthSin * 0.7;
      const satOpacity = isFront ? "1" : "0.72";

      const active = isFront ? frontSat : backSat;
      const hidden = isFront ? backSat : frontSat;

      active.setAttribute("cx", satX.toFixed(2));
      active.setAttribute("cy", satY.toFixed(2));
      active.setAttribute("r", satRadius.toFixed(2));
      active.setAttribute("fill-opacity", satOpacity);
      active.style.display = "";
      hidden.style.display = "none";
    };

    const tick = (now: number) => {
      const delta = Math.min(100, Math.max(0, now - lastNow));
      lastNow = now;
      accumulatedMs = (accumulatedMs + delta) % ORBIT_DURATION_MS;
      const nextAngle =
        INITIAL_ANGLE + (accumulatedMs / ORBIT_DURATION_MS) * Math.PI * 2;
      applyAngle(nextAngle);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId || !isVisible || !isTabVisible) return;
      lastNow = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!rafId) return;
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && isTabVisible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    observer.observe(svg);

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isVisible && isTabVisible) start();
      else stop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    start();

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const strokeColor = variant === "dark" ? "#E7E7E3" : "#242324";
  const satelliteColor = variant === "dark" ? "#E7E7E3" : "#242324";

  const initX = ELLIPSE_CX + ELLIPSE_RX * Math.cos(INITIAL_ANGLE);
  const initY = ELLIPSE_CY + ELLIPSE_RY * Math.sin(INITIAL_ANGLE);
  const initR = 4.2 + Math.sin(INITIAL_ANGLE) * 0.7;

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
      ref={svgRef}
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
        <circle
          ref={backSatRef}
          cx={initX}
          cy={initY}
          r={initR}
          fill={satelliteColor}
          fillOpacity="0.72"
          style={{ display: "none" }}
        />

        {/* 3. Core Hover Gray Orb (#A6A5A3) */}
        <circle cx={PLANET_CX} cy={PLANET_CY} r={PLANET_R} fill="#A6A5A3" />

        {/* 4. Front half of true ellipse (in front of planet) */}
        <path
          d={frontArcPath}
          stroke={`url(#${gradientId})`}
          strokeWidth="1.2"
        />

        {/* 5. Satellite when passing IN FRONT of the planet */}
        <circle
          ref={frontSatRef}
          cx={initX}
          cy={initY}
          r={initR}
          fill={satelliteColor}
          fillOpacity="1"
        />
      </g>
    </svg>
  );
}
