"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { FaVimeoV, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { useScrollPosition, type SectionId } from "./hooks/useScrollPosition";
import HeroReelStage from "../components/HeroReelStage";
import WorkGrid from "../components/WorkGrid";
import VideoModal from "../components/VideoModal";
import SectionHeading from "../components/SectionHeading";
import OrbitalMark from "../components/OrbitalMark";
import ContactForm from "../components/ContactForm";
import {
  DEMO_REEL,
  PROJECTS,
  CLIENTS,
  DISCIPLINES,
  INTERSECTION_PILLARS,
  PIPELINE_TOOLS,
  PRODUCTION_STACK,
  INTERNATIONAL_PARTNERS,
  CONTACT_INFO,
  SOCIAL_LINKS,
  type VideoItem,
} from "../data/portfolio";

const NAV_ITEMS: Array<{ label: string; id: SectionId }> = [
  { label: "Reel", id: "reel" },
  { label: "Work", id: "work" },
  { label: "Craft", id: "craft" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Home() {
  const { scrollProgress, activeSection, isScrolled } = useScrollPosition();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [playlist, setPlaylist] = useState<VideoItem[]>(PROJECTS);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 88;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, []);

  // Accessible Mobile Drawer keyboard + scroll lock + focus restoration
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const triggerEl = mobileMenuTriggerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      mobileCloseBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerEl?.focus();
    };
  }, [mobileMenuOpen]);

  const handleOpenReel = useCallback(() => {
    setPlaylist([DEMO_REEL]);
    setActiveVideo(DEMO_REEL);
  }, []);

  const handleSelectProject = useCallback(
    (project: VideoItem, visibleList: VideoItem[]) => {
      setPlaylist(visibleList);
      setActiveVideo(project);
    },
    []
  );

  const handleStepVideo = useCallback(
    (direction: -1 | 1) => {
      if (!activeVideo || playlist.length <= 1) return;
      const currentIndex = playlist.findIndex((p) => p.id === activeVideo.id);
      if (currentIndex === -1) return;
      const nextIndex =
        (currentIndex + direction + playlist.length) % playlist.length;
      setActiveVideo(playlist[nextIndex]);
    },
    [activeVideo, playlist]
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  }, []);

  const renderSocialIcon = (label: string) => {
    if (label === "Vimeo")
      return <FaVimeoV className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    if (label === "LinkedIn")
      return (
        <FaLinkedinIn className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      );
    return <FaInstagram className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-hover-bone text-hover-ink">
        {/* Skip to Main Content Link (WCAG 2.4.1) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[300] focus:px-4 focus:py-2.5 focus:bg-hover-ink focus:text-hover-bone focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em]"
        >
          Skip to main content
        </a>

        {/* GPU-Composited Hairline Scroll Progress (scaleX only — zero layout reflow) */}
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] bg-hover-ink z-[120] origin-left will-change-transform pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        {/* Minimal Studio Header */}
        <header
          className={`fixed top-0 left-0 right-0 z-[100] transition-[background-color,border-color] duration-200 ease-out-ui ${
            isScrolled
              ? "bg-hover-bone/92 backdrop-blur-md border-b border-hover-ink/12"
              : "bg-hover-bone/85 backdrop-blur-sm border-b border-transparent"
          }`}
        >
          <div className="container-editorial h-20 flex items-center justify-between gap-6">
            {/* Official Hover Wordmark with strict clear space (BrandGuidelines_HOVER.pdf p.12) */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-4 py-2 pr-2 group"
              aria-label="Hover Studio — Back to top"
            >
              <Image
                src="/images/brand/HOVER-ColorDARK.png"
                alt="Hover"
                width={110}
                height={46}
                priority
                className="h-7 sm:h-8 w-auto object-contain"
              />
              <span
                className="hidden lg:inline-block h-4 w-px bg-hover-ink/20"
                aria-hidden="true"
              />
              <span className="hidden lg:inline-block font-mono text-[11px] uppercase tracking-[0.15em] text-hover-muted group-hover:text-hover-ink transition-colors duration-150">
                Luan Carvalho
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav
              className="hidden md:flex items-center gap-6 lg:gap-8"
              aria-label="Primary navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => scrollToSection(item.id)}
                    className={`relative py-2 px-1 font-display text-[15px] tracking-[-0.01em] transition-colors duration-150 ease-out-ui flex items-center gap-1.5 ${
                      isActive
                        ? "text-hover-ink font-medium"
                        : "text-hover-muted hover:text-hover-ink"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full bg-hover-ink transition-[transform,opacity] duration-200 ease-out-ui ${
                        isActive
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-75"
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right: Socials & Direct CTA */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-1">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} (${link.handle})`}
                    title={`${link.label} — ${link.handle}`}
                    className="inline-flex items-center justify-center w-9 h-9 text-hover-muted hover:text-hover-ink transition-colors duration-150 ease-out-ui"
                  >
                    {renderSocialIcon(link.label)}
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-hover-ink text-hover-bone text-xs font-mono uppercase tracking-[0.14em] hover:bg-hover-obsidian active:scale-[0.97] transition-[transform,background-color] duration-150 ease-out-ui"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-hover-gray"
                  aria-hidden="true"
                />
                <span>Book / Inquire</span>
              </button>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              ref={mobileMenuTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[68px] px-3.5 py-2 border border-hover-ink/25 font-mono text-xs uppercase tracking-[0.14em] text-hover-ink active:scale-[0.97] transition-transform duration-150 ease-out-ui"
            >
              <span>Menu</span>
            </button>
          </div>
        </header>

        {/* Mobile Fullscreen Drawer (Hover Dark Palette) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] },
              }}
              exit={{
                opacity: 0,
                transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] },
              }}
              className="fixed inset-0 z-[150] bg-hover-ink text-hover-bone flex flex-col justify-between p-6 overflow-y-auto overscroll-contain hover-grain"
            >
              <div className="relative z-10 flex items-center justify-between">
                <Image
                  src="/images/brand/HOVER-ColorLIGHT.png"
                  alt="Hover"
                  width={104}
                  height={43}
                  className="h-7 w-auto object-contain"
                />
                <button
                  ref={mobileCloseBtnRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] px-4 py-2 border border-hover-bone/25 font-mono text-xs uppercase tracking-[0.14em] text-hover-bone active:scale-[0.97] transition-transform duration-150 ease-out-ui"
                >
                  Close
                </button>
              </div>

              <nav
                className="relative z-10 flex flex-col gap-4 my-auto py-8"
                aria-label="Mobile navigation"
              >
                {NAV_ITEMS.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.28,
                        delay: Math.min(idx * 0.045, 0.2),
                        ease: [0.23, 1, 0.32, 1],
                      },
                    }}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setTimeout(() => scrollToSection(item.id), 120);
                    }}
                    className="flex items-baseline gap-4 py-1 text-left font-display text-4xl tracking-[-0.03em] text-hover-bone hover:text-hover-gray transition-colors duration-150"
                  >
                    <span className="font-mono text-xs tabular-nums text-hover-gray">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </motion.button>
                ))}
              </nav>

              <div className="relative z-10 border-t border-hover-bone/15 pt-5 flex flex-col gap-3">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-display text-lg text-hover-bone py-1"
                >
                  {CONTACT_INFO.email}
                </a>
                <div className="flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-[0.14em] text-hover-gray">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 hover:text-hover-bone transition-colors duration-150"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {/* ================================================================
              HERO + ABOVE-THE-FOLD DEMO REEL STAGE (#reel)
             ================================================================ */}
          <section id="reel" className="pt-28 sm:pt-32 pb-12 sm:pb-16">
            <div className="container-editorial">
              {/* Editorial Top Strip — Compact so Demo Reel 2026 owns the viewport */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-7 sm:mb-9"
              >
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-hover-muted mb-3">
                    <span className="text-hover-ink font-medium">
                      Luan Carvalho
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-hover-ink font-medium tabular-nums">
                      {CONTACT_INFO.experience}
                    </span>
                    <span className="hidden sm:inline" aria-hidden="true">
                      ·
                    </span>
                    <span className="w-full sm:w-auto">
                      Senior Motion Designer &amp; Creative Director
                    </span>
                  </div>

                  <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] leading-[1.03] tracking-[-0.035em] text-hover-ink text-balance max-w-[16ch]">
                    Motion direction &amp; animation built to move brands
                    <span className="text-hover-muted" aria-hidden="true">
                      .
                    </span>
                  </h1>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-end lg:items-end lg:text-right gap-4">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-hover-muted max-w-md font-normal text-pretty">
                    Commercial 2D/3D animation, creative direction, and
                    AI-assisted production workflows for global brands,
                    agencies, and HealthTech teams—founder at{" "}
                    <span className="text-hover-ink font-medium">
                      Hover Studio
                    </span>
                    .
                  </p>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.13em]">
                    <span className="inline-flex items-center gap-2 text-hover-ink">
                      <span
                        className="w-2 h-2 rounded-full bg-hover-ink"
                        aria-hidden="true"
                      />
                      <span>Available Worldwide</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToSection("work")}
                      className="py-1.5 text-hover-muted hover:text-hover-ink underline underline-offset-4 decoration-hover-muted/60 hover:decoration-hover-ink transition-colors duration-150"
                    >
                      Selected Work ↓
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Full-Width Cinema Demo Reel Player */}
              <HeroReelStage onPlayReel={handleOpenReel} />
            </div>
          </section>

          {/* ================================================================
              SELECTED CLIENTS & STUDIO ROSTER — Architectural Proof Strip
             ================================================================ */}
          <section
            aria-label="Selected clients and studio collaborations"
            className="border-y border-hover-ink/12 bg-hover-boneLight/65 py-7 sm:py-9"
          >
            <div className="container-editorial space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="shrink-0 font-display text-sm tracking-[-0.01em]">
                  <span className="font-semibold text-hover-ink">selected</span>
                  <span className="text-hover-muted">.clients</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:justify-end gap-x-8 xl:gap-x-10 gap-y-2.5">
                  {CLIENTS.map((client) => (
                    <span
                      key={client}
                      className="font-display font-medium text-base sm:text-lg tracking-[-0.02em] text-hover-ink/80"
                    >
                      {client}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-hover-ink/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 font-mono text-xs text-hover-muted">
                <span className="uppercase tracking-[0.14em] shrink-0">
                  Remote agency &amp; studio collaborations
                </span>
                <p className="text-hover-ink tracking-[0.02em]">
                  {INTERNATIONAL_PARTNERS.join(" · ")}
                </p>
              </div>
            </div>
          </section>

          {/* ================================================================
              SELECTED WORK ARCHIVE (#work)
             ================================================================ */}
          <section id="work" className="py-20 sm:py-28 lg:py-32">
            <div className="container-editorial">
              <SectionHeading
                primary="work"
                secondary="selected"
                meta={`${String(PROJECTS.length).padStart(
                  2,
                  "0"
                )} Curated Films · 2022–2025`}
              />

              <WorkGrid
                projects={PROJECTS}
                onSelectProject={handleSelectProject}
              />
            </div>
          </section>

          {/* ================================================================
              CRAFT & DISCIPLINES (#craft) — Official Hover Dark Section
             ================================================================ */}
          <section
            id="craft"
            className="bg-hover-ink text-hover-bone py-24 sm:py-32 hover-grain overflow-hidden"
          >
            <div className="container-editorial relative z-10">
              <SectionHeading
                primary="craft"
                secondary="disciplines"
                theme="dark"
                meta="Animation · Design · Post-Production"
              />

              {/* Editorial Intro + Hover Orbital Satellite Motif */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-12 sm:py-16 border-b border-hover-bone/12">
                <div className="lg:col-span-8">
                  <p className="font-display font-light text-2xl sm:text-3xl md:text-4xl leading-[1.2] tracking-[-0.025em] text-hover-bone max-w-3xl text-balance">
                    Built on constant motion and evolution—combining craft-led
                    animation with senior production discipline from initial
                    styleframe to final master
                    <span className="text-hover-gray" aria-hidden="true">
                      .
                    </span>
                  </p>
                </div>
                <div className="lg:col-span-4 flex lg:justify-end">
                  <OrbitalMark variant="dark" size="lg" />
                </div>
              </div>

              {/* 3 Official Hover Pillars ("matizes.") */}
              <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-hover-bone/12 border-b border-hover-bone/12">
                {DISCIPLINES.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="py-10 lg:py-12 lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-8"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-hover-gray mb-5">
                        <span className="tabular-nums">{item.index}</span>
                        <span>{item.subtitle}</span>
                      </div>

                      <h3 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-hover-bone">
                        {item.name}
                        <span className="text-hover-gray" aria-hidden="true">
                          .
                        </span>
                      </h3>

                      <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-hover-bone/80 font-normal text-pretty">
                        {item.description}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-hover-bone/10 pt-5">
                      {item.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-center gap-2.5 text-sm text-hover-gray"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-hover-gray/80 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              {/* Tools & Studio Pipeline Strip */}
              <div className="pt-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-hover-gray shrink-0">
                  pipeline.tools
                </span>
                <div className="flex flex-wrap gap-2">
                  {PIPELINE_TOOLS.map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-1.5 border border-hover-bone/15 text-xs font-mono tracking-[0.04em] text-hover-bone/90"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              ABOUT PROFILE (#about) — Health/Medicine + Art/Motion + AI
             ================================================================ */}
          <section id="about" className="py-24 sm:py-32">
            <div className="container-editorial">
              <SectionHeading
                primary="about"
                secondary="profile"
                meta="Belém, Brazil · Working Worldwide"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-12 sm:mt-16">
                {/* Editorial Narrative */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:col-span-7 space-y-6"
                >
                  <p className="font-display font-medium text-2xl sm:text-3xl md:text-[2.25rem] leading-[1.18] tracking-[-0.025em] text-hover-ink text-balance">
                    I&apos;m Luan Carvalho—a Senior Motion Designer &amp;
                    Creative Director with over 8 years turning complex ideas
                    into expressive, tactile motion
                    <span className="text-hover-muted" aria-hidden="true">
                      .
                    </span>
                  </p>

                  <p className="text-base leading-relaxed text-hover-muted font-normal max-w-[65ch] text-pretty">
                    As founder and creative director at{" "}
                    <span className="text-hover-ink font-medium">
                      Hover Studio
                    </span>
                    , I partner with creative directors, agencies, and global
                    remote pipelines—including{" "}
                    {INTERNATIONAL_PARTNERS.map((partner, idx) => (
                      <span key={partner}>
                        <span className="text-hover-ink font-medium">
                          {partner}
                        </span>
                        {idx < INTERNATIONAL_PARTNERS.length - 2
                          ? ", "
                          : idx === INTERNATIONAL_PARTNERS.length - 2
                          ? ", and "
                          : ""}
                      </span>
                    ))}
                    —delivering commercial spots, brand motion systems, and
                    editable After Effects production for brands such as BMW,
                    Pringles, Vale, Jeep, Skol, Wizard, and Density.
                  </p>

                  <p className="text-base leading-relaxed text-hover-muted font-normal max-w-[65ch] text-pretty">
                    Alongside commercial motion direction, I integrate{" "}
                    <span className="text-hover-ink font-medium">
                      AI-assisted creative workflows
                    </span>{" "}
                    into pre-production, exploration, and repeatable pipeline
                    systems—using automation to accelerate iteration while
                    keeping direction, pacing, and visual craft firmly human.
                  </p>

                  <p className="text-base leading-relaxed text-hover-muted font-normal max-w-[65ch] text-pretty">
                    I am also an undergraduate{" "}
                    <span className="text-hover-ink font-medium">
                      Medicine student at UNIESAMAZ
                    </span>{" "}
                    (entering the 3rd semester in January 2027). Studying
                    foundational anatomy, physiology, and scientific references
                    firsthand allows me to collaborate more accurately with
                    biotech, pharma, and HealthTech teams on scientific
                    storytelling and visual communication.
                  </p>

                  <div>
                    <Link
                      href="/medical"
                      className="inline-flex items-center gap-2 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-hover-ink underline underline-offset-4 decoration-hover-muted/70 hover:text-hover-muted hover:decoration-hover-ink transition-colors duration-150"
                    >
                      <span>Medical &amp; biotech motion</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>

                  {/* Coherent 3-Pillar Intersection Matrix */}
                  <div className="border-t border-hover-ink/15 pt-7 mt-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
                      <h3 className="font-display font-semibold text-lg sm:text-xl tracking-[-0.02em] text-hover-ink">
                        Where Craft Meets Science &amp; AI
                        <span className="text-hover-muted" aria-hidden="true">
                          .
                        </span>
                      </h3>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-hover-muted">
                        Motion · AI · Medicine
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {INTERSECTION_PILLARS.map((pillar) => (
                        <div
                          key={pillar.index}
                          className="border border-hover-ink/15 bg-hover-boneLight/50 p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                            <p className="font-display font-medium text-base sm:text-lg tracking-[-0.015em] text-hover-ink">
                              <span className="font-mono text-xs tabular-nums text-hover-muted mr-2.5">
                                {pillar.index}
                              </span>
                              {pillar.title}
                            </p>
                            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-hover-muted">
                              {pillar.meta}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-hover-muted font-normal text-pretty">
                            {pillar.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Production Stack Block */}
                  <div className="border-t border-hover-ink/15 pt-7 mt-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
                      <h3 className="font-display font-semibold text-lg sm:text-xl tracking-[-0.02em] text-hover-ink">
                        Production Stack
                        <span className="text-hover-muted" aria-hidden="true">
                          .
                        </span>
                      </h3>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-hover-muted">
                        2D · 3D · Rigging · AI
                      </span>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                      {PRODUCTION_STACK.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 py-2 border-b border-hover-ink/12 text-sm sm:text-[15px] text-hover-ink"
                        >
                          <span className="font-mono text-xs tabular-nums text-hover-muted">
                            0{idx + 1}
                          </span>
                          <span className="font-display tracking-[-0.01em]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Senior Metrics Bar */}
                  <div className="grid grid-cols-3 gap-4 sm:gap-8 border-y border-hover-ink/15 py-7 my-8">
                    <div>
                      <p className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-hover-ink tabular-nums">
                        08<span className="text-hover-muted">+</span>
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-hover-muted mt-1">
                        Years in Motion
                      </p>
                    </div>
                    <div>
                      <p className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-hover-ink tabular-nums">
                        2D<span className="text-hover-muted">/</span>3D
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-hover-muted mt-1">
                        Full Pipeline
                      </p>
                    </div>
                    <div>
                      <p className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-hover-ink tabular-nums">
                        UTC<span className="text-hover-muted">-3</span>
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-hover-muted mt-1">
                        Global Remote
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-hover-muted font-normal max-w-[65ch] text-pretty">
                    Outside the timeline, I draw inspiration from cinema, video
                    games, and architectural lighting—and spend my favorite
                    hours offline with my wife and daughter.
                  </p>
                </motion.div>

                {/* Framed 3D Environment Artwork */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="lg:col-span-5 lg:sticky lg:top-28"
                >
                  <div className="relative outline outline-1 -outline-offset-1 outline-black/10 bg-hover-obsidian overflow-hidden">
                    <div className="relative aspect-square w-full">
                      <Image
                        src="/images/about-image.png"
                        alt="Personal 3D environment render by Luan Carvalho"
                        fill
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover transition-transform duration-500 ease-editorial hover:scale-[1.02]"
                      />
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-hover-muted">
                    <span>Personal 3D Study · Lookdev</span>
                    <span>Hover Studio</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ================================================================
              CONTACT & STUDIO FOOTER (#contact) — Hover Dark Closer
             ================================================================ */}
          <section
            id="contact"
            className="bg-hover-ink text-hover-bone pt-24 sm:pt-32 pb-12 hover-grain"
          >
            <div className="container-editorial relative z-10">
              <SectionHeading
                primary="contact"
                secondary="inquiries"
                theme="dark"
                meta={CONTACT_INFO.availability}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-12 sm:mt-16 pb-20 border-b border-hover-bone/12">
                {/* Left: High-Impact Direct Studio Contact */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-10">
                  <div>
                    <h3 className="font-display font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-[-0.03em] text-hover-bone text-balance">
                      Let&apos;s make something move
                      <span className="text-hover-gray" aria-hidden="true">
                        .
                      </span>
                    </h3>

                    <p className="mt-5 text-sm sm:text-base text-hover-gray font-normal leading-relaxed max-w-md text-pretty">
                      Available for international brand commissions, remote
                      agency bookings, senior motion direction, and HealthTech
                      or biotech visual storytelling worldwide.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {/* Direct Email + One-Click Copy */}
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-hover-gray mb-2">
                        Direct Email
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={`mailto:${CONTACT_INFO.email}`}
                          className="font-display text-xl sm:text-2xl tracking-[-0.02em] text-hover-bone hover:text-hover-gray transition-colors duration-150 underline underline-offset-4 decoration-hover-bone/30"
                        >
                          {CONTACT_INFO.email}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="min-h-[36px] px-3 py-1.5 border border-hover-bone/25 font-mono text-xs uppercase tracking-[0.12em] text-hover-gray hover:text-hover-bone hover:border-hover-bone/60 active:scale-[0.97] transition-[transform,color,border-color] duration-150 ease-out-ui"
                        >
                          {copiedEmail ? "Copied" : "Copy"}
                        </button>
                        <span className="sr-only" role="status" aria-live="polite">
                          {copiedEmail ? "Email copied to clipboard" : ""}
                        </span>
                      </div>
                    </div>

                    {/* Phone & Location */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-hover-bone/12">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.15em] text-hover-gray mb-1.5">
                          Phone / WhatsApp
                        </p>
                        <a
                          href={CONTACT_INFO.phoneHref}
                          className="inline-block py-1.5 text-sm sm:text-base text-hover-bone hover:text-hover-gray transition-colors duration-150 tabular-nums"
                        >
                          {CONTACT_INFO.phone}
                        </a>
                      </div>

                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.15em] text-hover-gray mb-1.5">
                          Base
                        </p>
                        <p className="py-1.5 text-sm sm:text-base text-hover-bone">
                          {CONTACT_INFO.location}
                        </p>
                      </div>
                    </div>

                    {/* Verified Social Channels */}
                    <div className="pt-3 border-t border-hover-bone/12">
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-hover-gray mb-3">
                        Channels
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {SOCIAL_LINKS.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 border border-hover-bone/25 text-xs font-mono uppercase tracking-[0.12em] text-hover-bone hover:bg-hover-bone hover:text-hover-ink active:scale-[0.97] transition-[transform,background-color,color] duration-150 ease-out-ui"
                          >
                            {renderSocialIcon(link.label)}
                            <span>{link.label}</span>
                            <span className="text-hover-gray group-hover:text-hover-muted normal-case tracking-normal hidden sm:inline transition-colors duration-150">
                              {link.handle}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Working Formspree Form */}
                <div className="lg:col-span-7">
                  <ContactForm />
                </div>
              </div>

              {/* Footer Architectural Bar */}
              <footer className="pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <Image
                    src="/images/brand/HOVER-ColorLIGHT.png"
                    alt="Hover Studio"
                    width={108}
                    height={45}
                    className="h-7 w-auto object-contain"
                  />
                  <span
                    className="h-4 w-px bg-hover-bone/20 hidden sm:inline-block"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs text-hover-gray">
                    ©{" "}
                    <span suppressHydrationWarning>
                      {new Date().getFullYear()}
                    </span>{" "}
                    Luan Carvalho · Hover Studio
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-xs uppercase tracking-[0.14em] text-hover-gray">
                  {NAV_ITEMS.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="py-1.5 hover:text-hover-bone transition-colors duration-150"
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    className="py-1.5 text-hover-bone hover:text-hover-gray transition-colors duration-150"
                  >
                    Top ↑
                  </button>
                </div>
              </footer>
            </div>
          </section>
        </main>

        {/* Upgraded Cinema Theater Modal */}
        <VideoModal
          item={activeVideo}
          onClose={() => setActiveVideo(null)}
          onPrev={() => handleStepVideo(-1)}
          onNext={() => handleStepVideo(1)}
          hasNavigation={playlist.length > 1}
        />
      </div>
    </MotionConfig>
  );
}
