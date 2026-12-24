"use client";

import { useEffect, useRef } from "react";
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;

    openerRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (hasNavigation && e.key === "ArrowLeft" && onPrev) {
        onPrev();
        return;
      }
      if (hasNavigation && e.key === "ArrowRight" && onNext) {
        onNext();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      openerRef.current?.focus();
    };
  }, [item, onClose, onPrev, onNext, hasNavigation]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          ref={dialogRef}
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[200] bg-hover-obsidian/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 overflow-y-auto overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          {/* Cinema Top Bar */}
          <div
            className="w-full max-w-6xl mx-auto flex items-start sm:items-center justify-between gap-4 text-hover-bone"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-hover-gray">
                <span>{item.client}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{item.year}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{item.duration}</span>
              </div>
              <h3
                id="video-modal-title"
                className="font-display font-medium text-xl sm:text-2xl tracking-[-0.02em] text-hover-bone truncate mt-0.5"
              >
                {item.title}
              </h3>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="shrink-0 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 border border-hover-bone/25 text-hover-bone hover:bg-hover-bone hover:text-hover-ink active:scale-[0.97] transition-[transform,background-color,color] duration-150 ease-out-ui font-mono text-xs uppercase tracking-[0.14em]"
              aria-label="Close video player"
            >
              <span>Close</span>
              <span className="opacity-70" aria-hidden="true">
                ESC
              </span>
            </button>
          </div>

          {/* Centered 16:9 Cinema Stage */}
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: { duration: 0.24, ease: [0.23, 1, 0.32, 1] },
            }}
            exit={{
              opacity: 0,
              scale: 0.99,
              transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] },
            }}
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
              <p className="text-sm text-hover-bone/85 font-normal text-pretty leading-relaxed">
                {item.summary}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-hover-gray mt-1.5">
                Role: {item.role} · {item.categories.join(" / ")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {hasNavigation && onPrev && onNext && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrev}
                    className="min-h-[40px] px-3.5 py-2 border border-hover-bone/25 text-xs font-mono uppercase tracking-[0.14em] hover:bg-hover-bone hover:text-hover-ink active:scale-[0.97] transition-[transform,background-color,color] duration-150 ease-out-ui"
                    aria-label="Previous project"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    className="min-h-[40px] px-3.5 py-2 border border-hover-bone/25 text-xs font-mono uppercase tracking-[0.14em] hover:bg-hover-bone hover:text-hover-ink active:scale-[0.97] transition-[transform,background-color,color] duration-150 ease-out-ui"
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
                className="inline-flex items-center min-h-[40px] px-3.5 py-2 border border-hover-bone/25 text-xs font-mono uppercase tracking-[0.14em] text-hover-gray hover:text-hover-bone hover:border-hover-bone/60 active:scale-[0.97] transition-[transform,color,border-color] duration-150 ease-out-ui"
              >
                Open on Vimeo ↗
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
