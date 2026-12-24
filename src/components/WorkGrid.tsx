"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { ProjectCategory, VideoItem } from "../data/portfolio";

interface WorkGridProps {
  projects: VideoItem[];
  onSelectProject: (project: VideoItem, visibleList: VideoItem[]) => void;
}

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "2D Animation",
  "3D Animation",
  "Brand Motion",
  "Compositing",
];

export default function WorkGrid({ projects, onSelectProject }: WorkGridProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>(
    "All"
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  const isEditorialMode = activeFilter === "All";

  const getSpanClass = (span?: VideoItem["gridSpan"]) => {
    if (!isEditorialMode) return "md:col-span-6";
    if (span === "wide") return "lg:col-span-7";
    if (span === "narrow") return "lg:col-span-5";
    return "lg:col-span-6";
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % CATEGORIES.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = CATEGORIES.length - 1;

    if (nextIdx !== -1) {
      e.preventDefault();
      setActiveFilter(CATEGORIES[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div>
      {/* Minimal Studio Category Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-8 mb-10">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by discipline"
        >
          {CATEGORIES.map((category, idx) => {
            const isActive = activeFilter === category;
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.categories.includes(category))
                    .length;

            return (
              <button
                key={category}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveFilter(category)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative isolate min-h-[40px] px-4 py-2 text-xs sm:text-sm font-display tracking-[-0.01em] rounded-full active:scale-[0.97] transition-[transform,color] duration-150 ease-out-ui ${
                  isActive
                    ? "text-hover-bone"
                    : "text-hover-muted hover:text-hover-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                    className="absolute inset-0 bg-hover-ink rounded-full z-0"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? "text-hover-gray" : "text-hover-muted"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p
          role="status"
          aria-live="polite"
          className="font-mono text-[11px] uppercase tracking-[0.14em] text-hover-muted tabular-nums"
        >
          Showing {String(filteredProjects.length).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")} films
        </p>
      </div>

      {/* Editorial 12-Column Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-8 lg:gap-y-14"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{
                duration: 0.28,
                delay: Math.min(idx * 0.035, 0.18),
                ease: [0.23, 1, 0.32, 1],
              }}
              className={`col-span-1 md:col-span-6 ${getSpanClass(
                project.gridSpan
              )}`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project, filteredProjects)}
                aria-label={`Play ${project.client} — ${project.title} (${project.duration})`}
                className="group block w-full text-left cursor-pointer active:scale-[0.99] transition-transform duration-150 ease-out-ui"
              >
                {/* Clean Gallery Image Frame with pure-black 10% inset edge */}
                <div
                  className={`relative w-full overflow-hidden bg-hover-obsidian outline outline-1 -outline-offset-1 outline-black/10 ${
                    isEditorialMode
                      ? "aspect-[16/10] lg:aspect-auto lg:h-[410px] xl:h-[450px]"
                      : "aspect-video"
                  }`}
                >
                  <Image
                    src={project.img}
                    alt={`${project.client} — ${project.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 55vw, 820px"
                    className={`object-cover ${
                      project.objectPosition ?? "object-center"
                    } transition-transform duration-500 ease-editorial group-hover:scale-[1.02]`}
                  />

                  {/* Subtle Hover Vignette */}
                  <div
                    className="absolute inset-0 bg-hover-obsidian/0 group-hover:bg-hover-obsidian/40 transition-colors duration-300 ease-out-ui"
                    aria-hidden="true"
                  />

                  {/* Top-right Duration Tag */}
                  <div
                    className="absolute top-3.5 right-3.5 px-2.5 py-1 bg-hover-obsidian/80 backdrop-blur-sm text-hover-bone font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums border border-hover-bone/15"
                    aria-hidden="true"
                  >
                    {project.duration}
                  </div>

                  {/* Centered Play Pill on Hover / Focus */}
                  <div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    aria-hidden="true"
                  >
                    <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-hover-bone text-hover-ink opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-[transform,opacity] duration-200 ease-editorial shadow-xl">
                      <span className="w-1.5 h-1.5 rounded-full bg-hover-muted" />
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-3.5 h-3.5 translate-x-[0.5px]"
                      >
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
                      </svg>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] font-medium">
                        Play Film
                      </span>
                    </div>
                  </div>
                </div>

                {/* Crisp Editorial Metadata Below Frame — AA Contrast Verified */}
                <div className="mt-4 flex items-start justify-between gap-4 border-t border-hover-ink/15 pt-3.5">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] tabular-nums text-hover-muted shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display font-medium text-lg sm:text-xl tracking-[-0.02em] text-hover-ink truncate">
                        <span>{project.client}</span>
                        <span
                          className="text-hover-muted mx-1.5 font-normal"
                          aria-hidden="true"
                        >
                          /
                        </span>
                        <span className="font-normal text-hover-muted">
                          {project.title}
                        </span>
                      </h3>
                    </div>
                    <p className="mt-1 pl-7 text-xs sm:text-sm text-hover-muted font-normal line-clamp-1">
                      {project.role}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-hover-muted">
                      {project.categories[0]}
                    </p>
                    <p className="font-mono text-[11px] tabular-nums text-hover-muted mt-0.5">
                      {project.year}
                    </p>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
