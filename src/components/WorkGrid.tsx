"use client";

import { useState } from "react";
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

  return (
    <div>
      {/* Minimal Studio Category Filters */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 mt-8 mb-10"
        role="tablist"
        aria-label="Filter projects by discipline"
      >
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.categories.includes(category))
                    .length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`relative px-4 py-2 text-xs sm:text-sm font-display tracking-[-0.01em] transition-colors duration-300 ${
                  isActive
                    ? "text-hover-bone"
                    : "text-hover-muted hover:text-hover-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute inset-0 bg-hover-ink rounded-full -z-10"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isActive ? "text-hover-gray" : "text-hover-muted/70"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="hidden sm:block font-mono text-[11px] uppercase tracking-[0.14em] text-hover-muted">
          Showing {String(filteredProjects.length).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")} pieces
        </p>
      </div>

      {/* Editorial 12-Column Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-8 lg:gap-y-14"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.04, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group cursor-pointer col-span-1 md:col-span-6 ${getSpanClass(
                project.gridSpan
              )}`}
              onClick={() => onSelectProject(project, filteredProjects)}
              role="button"
              tabIndex={0}
              aria-label={`Watch ${project.client} — ${project.title} (${project.duration})`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project, filteredProjects);
                }
              }}
            >
              {/* Clean Gallery Image Frame */}
              <div
                className={`relative w-full overflow-hidden bg-hover-obsidian border border-hover-ink/15 ${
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
                  } transition-transform duration-700 ease-editorial group-hover:scale-[1.045]`}
                />

                {/* Subtle Hover Vignette */}
                <div className="absolute inset-0 bg-hover-obsidian/0 group-hover:bg-hover-obsidian/45 transition-colors duration-500" />

                {/* Top-right Duration Tag */}
                <div className="absolute top-3.5 right-3.5 px-2.5 py-1 bg-hover-obsidian/75 backdrop-blur-sm text-hover-bone font-mono text-[10px] uppercase tracking-[0.14em] tabular-nums border border-hover-bone/15 opacity-90 group-hover:opacity-100 transition-opacity">
                  {project.duration}
                </div>

                {/* Centered Play Pill on Hover */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-hover-bone text-hover-ink opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-editorial shadow-xl">
                    <span className="w-2 h-2 rounded-full bg-hover-gray" />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-3.5 h-3.5"
                    >
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
                    </svg>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] font-medium">
                      Play Film
                    </span>
                  </div>
                </div>
              </div>

              {/* Crisp Editorial Metadata Below Frame */}
              <div className="mt-4 flex items-start justify-between gap-4 border-t border-hover-ink/12 pt-3.5">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] tabular-nums text-hover-gray">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display font-medium text-lg sm:text-xl tracking-[-0.02em] text-hover-ink group-hover:text-hover-ink/80 transition-colors truncate">
                      <span>{project.client}</span>
                      <span className="text-hover-gray mx-1.5 font-light">/</span>
                      <span className="font-normal text-hover-ink/80">
                        {project.title}
                      </span>
                    </h3>
                  </div>
                  <p className="mt-1 pl-7 text-xs sm:text-sm text-hover-muted font-light line-clamp-1">
                    {project.role}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-hover-muted">
                    {project.categories[0]}
                  </p>
                  <p className="font-mono text-[11px] tabular-nums text-hover-gray mt-0.5">
                    {project.year}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
