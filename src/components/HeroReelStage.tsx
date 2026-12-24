"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { DEMO_REEL } from "../data/portfolio";

interface HeroReelStageProps {
  onPlayReel: () => void;
}

export default function HeroReelStage({ onPlayReel }: HeroReelStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [loopPaused, setLoopPaused] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 200, damping: 24, mass: 0.7 });
  const springY = useSpring(rawY, { stiffness: 200, damping: 24, mass: 0.7 });

  // Pause offscreen ambient video to preserve GPU/battery and respect reduced motion
  useEffect(() => {
    const video = videoRef.current;
    const stage = stageRef.current;
    if (!video || !stage) return;

    if (shouldReduceMotion || loopPaused) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loopPaused && !shouldReduceMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(stage);

    return () => observer.disconnect();
  }, [loopPaused, shouldReduceMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || shouldReduceMotion || !stageRef.current) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(Math.max(-64, Math.min(64, relX * 130)));
    rawY.set(Math.max(-36, Math.min(36, relY * 80)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const showVideoLoop = Boolean(DEMO_REEL.loopVideoUrl) && !shouldReduceMotion;

  return (
    <motion.div
      ref={stageRef}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
      className="w-full bg-hover-obsidian border border-hover-ink/20 overflow-hidden"
    >
      {/* Clean 16:9 Cinema Frame — Unobstructed on both mobile and desktop */}
      <button
        type="button"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onPlayReel}
        aria-label={`Play ${DEMO_REEL.title} with sound (${DEMO_REEL.duration})`}
        className="group relative block w-full aspect-[16/9] max-h-[70vh] bg-hover-obsidian overflow-hidden cursor-pointer text-left hover-grain focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-hover-bone"
      >
        {showVideoLoop ? (
          <video
            ref={videoRef}
            src={DEMO_REEL.loopVideoUrl}
            poster={DEMO_REEL.img}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
          />
        ) : (
          <Image
            src={DEMO_REEL.img}
            alt={`${DEMO_REEL.client} — ${DEMO_REEL.title}`}
            fill
            priority
            sizes="(max-width: 1480px) 100vw, 1480px"
            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
          />
        )}

        {/* Subtle Cinema Scrim — keeps video vivid without hiding work */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-hover-obsidian/55 via-hover-obsidian/15 to-hover-obsidian/45 transition-opacity duration-300 ease-out-ui group-hover:opacity-90 z-[2]"
          aria-hidden="true"
        />

        {/* Architectural Viewfinder Corner Brackets */}
        <div
          className="pointer-events-none absolute inset-3.5 sm:inset-6 z-[3]"
          aria-hidden="true"
        >
          <span className="absolute top-0 left-0 w-3 h-3 sm:w-3.5 sm:h-3.5 border-t border-l border-hover-bone/45 transition-colors duration-200 ease-out-ui group-hover:border-hover-bone/85" />
          <span className="absolute top-0 right-0 w-3 h-3 sm:w-3.5 sm:h-3.5 border-t border-r border-hover-bone/45 transition-colors duration-200 ease-out-ui group-hover:border-hover-bone/85" />
          <span className="absolute bottom-0 left-0 w-3 h-3 sm:w-3.5 sm:h-3.5 border-b border-l border-hover-bone/45 transition-colors duration-200 ease-out-ui group-hover:border-hover-bone/85" />
          <span className="absolute bottom-0 right-0 w-3 h-3 sm:w-3.5 sm:h-3.5 border-b border-r border-hover-bone/45 transition-colors duration-200 ease-out-ui group-hover:border-hover-bone/85" />
        </div>

        {/* Top HUD Rail */}
        <div
          className="pointer-events-none absolute top-4 sm:top-7 left-5 sm:left-10 right-5 sm:right-10 flex items-center justify-between z-[4] text-hover-bone"
          aria-hidden="true"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-hover-gray" />
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-hover-bone">
              {DEMO_REEL.badge}
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-hover-bone/85">
            <span className="hidden sm:inline">24 FPS · HD</span>
            <span className="hidden sm:inline text-hover-gray">/</span>
            <span className="tabular-nums text-hover-bone">
              {DEMO_REEL.duration}
            </span>
          </div>
        </div>

        {/* Center Magnetic Orbital Play Core */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-[4]">
          <motion.div
            style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
            className="relative flex items-center justify-center transition-transform duration-150 ease-out-ui group-active:scale-[0.96]"
          >
            <div className="relative w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 flex items-center justify-center">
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

              {/* Inner Core Play Medallion — optical right nudge on play triangle */}
              <div className="w-[72px] h-[72px] sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full bg-hover-bone/95 text-hover-ink backdrop-blur-md flex flex-col items-center justify-center shadow-2xl transition-[transform,background-color] duration-200 ease-out-ui group-hover:scale-[1.04] group-hover:bg-hover-bone">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 sm:w-7 sm:h-7 translate-x-[1.5px]"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
                </svg>
                <span className="mt-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] font-medium">
                  Play Reel
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </button>

      {/* Attached Architectural Cinema Caption Rail (never collides with video or play button) */}
      <div className="bg-hover-obsidian border-t border-hover-bone/12 px-5 py-4 sm:px-8 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-hover-bone">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-display font-medium text-lg sm:text-xl tracking-[-0.02em] text-hover-bone">
              {DEMO_REEL.title}
            </p>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-hover-gray">
              Animation · Design · Post
            </span>
          </div>
          <p className="text-xs sm:text-sm text-hover-gray mt-1 font-normal text-pretty">
            {DEMO_REEL.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onPlayReel}
            className="inline-flex items-center justify-center gap-2.5 min-h-[40px] px-4 py-2 bg-hover-bone text-hover-ink font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-hover-boneLight active:scale-[0.97] transition-[transform,background-color] duration-150 ease-out-ui"
          >
            <span>Watch With Sound</span>
            <span className="tabular-nums text-hover-muted">
              {DEMO_REEL.duration}
            </span>
          </button>

          {showVideoLoop && (
            <button
              type="button"
              onClick={() => setLoopPaused((prev) => !prev)}
              aria-pressed={loopPaused}
              aria-label={
                loopPaused ? "Play background preview" : "Pause background preview"
              }
              className="inline-flex items-center justify-center min-h-[40px] px-3.5 py-2 border border-hover-bone/25 font-mono text-[11px] uppercase tracking-[0.14em] text-hover-gray hover:text-hover-bone hover:border-hover-bone/55 active:scale-[0.97] transition-[transform,color,border-color] duration-150 ease-out-ui"
            >
              {loopPaused ? "Play Loop" : "Pause Loop"}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
