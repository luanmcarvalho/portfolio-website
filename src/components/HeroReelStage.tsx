"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { DEMO_REEL } from "../data/portfolio";

interface HeroReelStageProps {
  onPlayReel: () => void;
}

export default function HeroReelStage({ onPlayReel }: HeroReelStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setCursorOffset({
      x: Math.max(-72, Math.min(72, relX * 150)),
      y: Math.max(-44, Math.min(44, relY * 96)),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCursorOffset({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={stageRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onPlayReel}
      role="button"
      tabIndex={0}
      aria-label={`Play ${DEMO_REEL.title} (${DEMO_REEL.duration})`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPlayReel();
        }
      }}
      className="group relative w-full aspect-[16/9] max-h-[76vh] bg-hover-obsidian overflow-hidden cursor-pointer border border-hover-ink/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-hover-ink hover-grain"
    >
      {/* Background Video Loop (ready as soon as loopVideoUrl is configured) OR crisp Cinema Still */}
      {DEMO_REEL.loopVideoUrl ? (
        <video
          src={DEMO_REEL.loopVideoUrl}
          poster={DEMO_REEL.img}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-[1.03]"
        />
      ) : (
        <Image
          src={DEMO_REEL.img}
          alt={`${DEMO_REEL.client} — ${DEMO_REEL.title}`}
          fill
          priority
          sizes="(max-width: 1480px) 100vw, 1480px"
          className="object-cover animate-reel-breathe transition-transform duration-1000 ease-editorial group-hover:scale-[1.04]"
        />
      )}

      {/* Atmospheric Cinema Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-hover-obsidian/85 via-hover-obsidian/25 to-hover-obsidian/45 transition-opacity duration-500 group-hover:via-hover-obsidian/35 z-[2]" />

      {/* Architectural Viewfinder Corner Brackets */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-6 z-[3]"
        aria-hidden="true"
      >
        <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-hover-bone/45 transition-all duration-500 group-hover:border-hover-bone/80" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-hover-bone/45 transition-all duration-500 group-hover:border-hover-bone/80" />
        <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-hover-bone/45 transition-all duration-500 group-hover:border-hover-bone/80" />
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-hover-bone/45 transition-all duration-500 group-hover:border-hover-bone/80" />
      </div>

      {/* Top HUD Rail */}
      <div className="absolute top-6 sm:top-8 left-6 sm:left-10 right-6 sm:right-10 flex items-center justify-between z-[4] text-hover-bone">
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-2 h-2 rounded-full bg-hover-gray animate-pulse" />
          <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-hover-bone/90">
            {DEMO_REEL.badge}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-hover-bone/75">
          <span>24 FPS · HD</span>
          <span className="text-hover-gray">/</span>
          <span className="tabular-nums text-hover-bone">
            {DEMO_REEL.duration}
          </span>
        </div>
      </div>

      {/* Center Magnetic Orbital Play Core */}
      <div className="absolute inset-0 flex items-center justify-center z-[4]">
        <motion.div
          animate={{
            x: isHovered ? cursorOffset.x : 0,
            y: isHovered ? cursorOffset.y : 0,
            scale: isHovered ? 1.06 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 190,
            damping: 22,
            mass: 0.7,
          }}
          className="relative flex items-center justify-center"
        >
          {/* Outer Rotating Orbital Ring with Hover Satellite Dot */}
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 flex items-center justify-center">
            <svg
              viewBox="0 0 180 180"
              className="absolute inset-0 w-full h-full animate-orbit-slow"
              aria-hidden="true"
            >
              <circle
                cx="90"
                cy="90"
                r="82"
                fill="none"
                stroke="#E7E7E3"
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <circle cx="90" cy="8" r="4.5" fill="#A6A5A3" />
            </svg>

            {/* Inner Core Button */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full bg-hover-bone/95 text-hover-ink backdrop-blur-md flex flex-col items-center justify-center shadow-2xl transition-colors duration-300 group-hover:bg-hover-bone">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 sm:w-7 sm:h-7 ml-1 transition-transform duration-300 group-hover:scale-110"
              >
                <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
              </svg>
              <span className="mt-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] font-medium">
                Play Reel
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Cinema HUD */}
      <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-10 right-6 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 z-[4] text-hover-bone">
        <div>
          <p className="font-display font-medium text-lg sm:text-2xl tracking-[-0.02em] leading-tight">
            {DEMO_REEL.title}
          </p>
          <p className="text-xs sm:text-sm text-hover-bone/75 mt-1 font-light">
            {DEMO_REEL.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-hover-bone/80">
          <span className="hidden md:inline text-hover-gray">
            Animation · Design · Post
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-hover-bone/30 bg-hover-obsidian/60 backdrop-blur-sm text-hover-bone group-hover:bg-hover-bone group-hover:text-hover-ink transition-colors duration-300">
            <span>Watch With Sound</span>
            <span className="tabular-nums">{DEMO_REEL.duration}</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}
