"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { VideoItem } from "../data/portfolio";

interface VideoModalProps {
  item: VideoItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasNavigation?: boolean;
}

export default function VideoModal({
  item,
  onClose,
  onPrev,
  onNext,
  hasNavigation = false,
}: VideoModalProps) {
  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (hasNavigation && e.key === "ArrowLeft" && onPrev) onPrev();
      if (hasNavigation && e.key === "ArrowRight" && onNext) onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext, hasNavigation]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] bg-hover-obsidian/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.client} — ${item.title}`}
        >
          {/* Cinema Top Bar */}
          <div
            className="w-full max-w-6xl mx-auto flex items-start sm:items-center justify-between gap-4 text-hover-bone"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-hover-gray">
                <span>{item.client}</span>
                <span>·</span>
                <span>{item.year}</span>
                <span>·</span>
                <span className="tabular-nums">{item.duration}</span>
              </div>
              <h3 className="font-display font-medium text-xl sm:text-2xl tracking-[-0.02em] text-hover-bone truncate mt-0.5">
                {item.title}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 border border-hover-bone/25 text-hover-bone hover:bg-hover-bone hover:text-hover-ink transition-colors duration-200 font-mono text-xs uppercase tracking-[0.14em]"
              aria-label="Close video player"
            >
              <span>Close</span>
              <span className="text-hover-gray">ESC</span>
            </button>
          </div>

          {/* Centered 16:9 Cinema Stage */}
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl mx-auto my-auto py-4"
          >
            <div className="relative w-full aspect-video bg-black border border-hover-bone/15 overflow-hidden shadow-2xl">
              <iframe
                src={`https://player.vimeo.com/video/${item.vimeoId}?autoplay=1&title=0&byline=0&portrait=0&color=E7E7E3&dnt=1`}
                title={`${item.client} — ${item.title}`}
                className="absolute inset-0 w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                allowFullScreen
              />
            </div>
          </motion.div>

          {/* Cinema Bottom Metadata & Navigation Bar */}
          <div
            className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-hover-bone border-t border-hover-bone/15 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm text-hover-bone/80 font-light">
                {item.summary}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-hover-gray mt-1">
                Role: {item.role} · {item.categories.join(" / ")}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {hasNavigation && onPrev && onNext && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={onPrev}
                    className="px-3 py-1.5 border border-hover-bone/25 text-xs font-mono uppercase tracking-[0.14em] hover:bg-hover-bone hover:text-hover-ink transition-colors"
                    aria-label="Previous project"
                  >
                    ← Prev
                  </button>
                  <button
                    onClick={onNext}
                    className="px-3 py-1.5 border border-hover-bone/25 text-xs font-mono uppercase tracking-[0.14em] hover:bg-hover-bone hover:text-hover-ink transition-colors"
                    aria-label="Next project"
                  >
                    Next →
                  </button>
                </div>
              )}

              <a
                href={item.vimeoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 border border-hover-bone/25 text-xs font-mono uppercase tracking-[0.14em] text-hover-gray hover:text-hover-bone hover:border-hover-bone/60 transition-colors"
              >
                Vimeo ↗
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
