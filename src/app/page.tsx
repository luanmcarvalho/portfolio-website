"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaVimeoV, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { useScrollPosition, type SectionId } from "./hooks/useScrollPosition";
import { trackMetric } from "../lib/analytics";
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

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 88;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, []);

  const handleOpenReel = useCallback(() => {
    trackMetric("Reel Play");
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
    if (label === "Vimeo") return <FaVimeoV className="w-3.5 h-3.5" />;
    if (label === "LinkedIn") return <FaLinkedinIn className="w-3.5 h-3.5" />;
    return <FaInstagram className="w-3.5 h-3.5" />;
  };

  return (
    <div className="min-h-screen bg-hover-bone text-hover-ink">
      {/* Hairline Scroll Progress */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-hover-ink z-[120] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Minimal Studio Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          isScrolled
            ? "bg-hover-bone/92 backdrop-blur-md border-b border-hover-ink/12"
            : "bg-hover-bone/80 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="container-editorial h-20 flex items-center justify-between gap-6">
          {/* Official Hover Wordmark with strict clear space (BrandGuidelines_HOVER.pdf p.12) */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-4 py-2 pr-2 group focus:outline-none"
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
            <span className="hidden lg:inline-block h-4 w-px bg-hover-ink/20" />
            <span className="hidden lg:inline-block font-mono text-[11px] uppercase tracking-[0.15em] text-hover-muted group-hover:text-hover-ink transition-colors">
              Luan Carvalho
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-7 lg:gap-9"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative font-display text-[15px] tracking-[-0.01em] transition-colors duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? "text-hover-ink font-medium"
                      : "text-hover-muted hover:text-hover-ink"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-hover-gray transition-all duration-300 ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Socials & Direct CTA */}
          <div className="hidden md:flex items-center gap-5">
            <div className="flex items-center gap-3.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (${link.handle})`}
                  title={`${link.label} — ${link.handle}`}
                  className="text-hover-muted hover:text-hover-ink transition-colors p-1"
                >
                  {renderSocialIcon(link.label)}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 px-4 py-2 bg-hover-ink text-hover-bone text-xs font-mono uppercase tracking-[0.14em] hover:bg-hover-obsidian transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-hover-gray" />
              <span>Book / Inquire</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden inline-flex items-center gap-2 px-3 py-2 border border-hover-ink/20 font-mono text-xs uppercase tracking-[0.14em] text-hover-ink"
          >
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer (Hover Dark Palette) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[150] bg-hover-ink text-hover-bone flex flex-col justify-between p-6 hover-grain"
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
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-1.5 border border-hover-bone/25 font-mono text-xs uppercase tracking-[0.14em]"
              >
                Close
              </button>
            </div>

            <nav className="relative z-10 flex flex-col gap-5 my-auto">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTimeout(() => scrollToSection(item.id), 120);
                  }}
                  className="flex items-baseline gap-4 text-left font-display text-4xl tracking-[-0.03em] text-hover-bone hover:text-hover-gray transition-colors"
                >
                  <span className="font-mono text-xs text-hover-gray">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="relative z-10 border-t border-hover-bone/15 pt-5 flex flex-col gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                onClick={() => trackMetric("Contact Click")}
                className="font-display text-lg text-hover-bone"
              >
                {CONTACT_INFO.email}
              </a>
              <div className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.14em] text-hover-gray">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-hover-bone transition-colors"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* ================================================================
            HERO + ABOVE-THE-FOLD DEMO REEL STAGE (#reel)
            Sander van Dijk × BUCK × Hover Official Identity
           ================================================================ */}
        <section id="reel" className="pt-28 sm:pt-32 pb-12 sm:pb-16">
          <div className="container-editorial">
            {/* Editorial Top Strip — Compact so the Demo Reel owns the viewport */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 sm:mb-10"
            >
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-hover-muted mb-3">
                  <span className="text-hover-ink font-medium">
                    Luan Carvalho
                  </span>
                  <span className="text-hover-gray">·</span>
                  <span>Senior Motion Designer &amp; Creative Director</span>
                  <span className="text-hover-gray">·</span>
                  <span>7+ Years</span>
                </div>

                <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] leading-[1.02] tracking-[-0.035em] text-hover-ink">
                  Commercial motion design for studios, agencies, and brands
                  <span className="text-hover-gray">.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-end lg:items-end lg:text-right gap-4">
                <p className="text-sm sm:text-[15px] leading-relaxed text-hover-muted max-w-md font-light">
                  2D &amp; 3D animation, art direction, and post-production for
                  agencies, studios, and global brands—founder at{" "}
                  <span className="text-hover-ink font-normal">
                    Hover Studio
                  </span>
                  .
                </p>

                <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.15em]">
                  <span className="inline-flex items-center gap-2 text-hover-ink">
                    <span className="w-2 h-2 rounded-full bg-hover-ink animate-pulse" />
                    <span>Available Worldwide</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToSection("work")}
                    className="text-hover-muted hover:text-hover-ink underline underline-offset-4 decoration-hover-gray transition-colors"
                  >
                    Selected Work ↓
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Full-Width Cinema Demo Reel Player */}
            <HeroReelStage onPlayReel={handleOpenReel} />
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  trackMetric("Availability Click");
                  scrollToSection("contact");
                }}
                className="inline-flex items-center gap-2 border border-hover-ink/20 px-4 py-3 text-sm font-medium text-hover-ink hover:bg-hover-ink hover:text-hover-bone transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hover-ink"
              >
                Check my availability
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            SELECTED CLIENTS ROSTER — Architectural Authority Strip
           ================================================================ */}
        <section
          aria-label="Selected clients"
          className="border-y border-hover-ink/12 bg-hover-boneLight/60 py-7 sm:py-9"
        >
          <div className="container-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="shrink-0 font-display text-sm tracking-[-0.01em]">
              <span className="font-semibold text-hover-ink">selected</span>
              <span className="text-hover-gray">.clients</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:justify-end gap-x-8 xl:gap-x-11 gap-y-3">
              {CLIENTS.map((client) => (
                <span
                  key={client}
                  className="font-display font-medium text-base sm:text-lg tracking-[-0.02em] text-hover-ink/65 hover:text-hover-ink transition-colors"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SELECTED WORK ARCHIVE (#work)
            Ordinary Folk × BUCK Editorial Grid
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
            BrandGuidelines_HOVER.pdf: matizes (animation / design / post-production)
            & orbital satellite concept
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
                <p className="font-display font-light text-2xl sm:text-3xl md:text-4xl leading-[1.2] tracking-[-0.025em] text-hover-bone max-w-3xl">
                  Built on constant motion and evolution—combining craft-led
                  animation with senior production discipline from initial
                  styleframe to final master
                  <span className="text-hover-gray">.</span>
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <OrbitalMark variant="dark" size="lg" />
              </div>
            </div>

            {/* 3 Official Hover Pillars ("matizes.") */}
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-hover-bone/12 border-b border-hover-bone/12">
              {DISCIPLINES.map((item) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="py-10 lg:py-12 lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-8"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-hover-gray mb-5">
                      <span>{item.index}</span>
                      <span>{item.subtitle}</span>
                    </div>

                    <h3 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-hover-bone">
                      {item.name}
                      <span className="text-hover-gray">.</span>
                    </h3>

                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-hover-bone/75 font-light">
                      {item.description}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-hover-bone/10 pt-5">
                    {item.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-hover-gray"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-hover-gray/70 shrink-0" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Tools & Studio Pipeline Strip */}
            <div className="pt-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-hover-gray shrink-0">
                pipeline.tools
              </span>
              <div className="flex flex-wrap gap-2">
                {PIPELINE_TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-1.5 border border-hover-bone/15 text-xs font-mono tracking-[0.04em] text-hover-bone/85 hover:border-hover-bone/45 transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            ABOUT PROFILE (#about) — Warm Bone Editorial Gallery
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 space-y-6"
              >
                <p className="font-display font-medium text-2xl sm:text-3xl md:text-[2.25rem] leading-[1.18] tracking-[-0.025em] text-hover-ink">
                  I&apos;m Luan Carvalho—a Senior Motion Designer &amp; Creative
                  Director with over 7 years turning brand strategy into
                  expressive, tactile motion
                  <span className="text-hover-gray">.</span>
                </p>

                <p className="text-base sm:text-lg leading-relaxed text-hover-muted font-light max-w-2xl">
                  As founder and creative director at{" "}
                  <span className="text-hover-ink font-normal">
                    Hover Studio
                  </span>
                  , I partner with creative directors, ad agencies, and
                  production teams across commercial spots, brand launches, and
                  product storytelling—delivering work for brands such as BMW,
                  Pringles, Vale, Jeep, Skol, Wizard, and Density.
                </p>

                <p className="text-base sm:text-lg leading-relaxed text-hover-muted font-light max-w-2xl">
                  I also study medicine, which helps me read clinical references,
                  anatomy, and mechanism-of-action materials directly. I bring
                  that scientific literacy to animation projects for biotech,
                  pharma, and medical technology teams.
                </p>

                <p className="text-base sm:text-lg leading-relaxed text-hover-muted font-light max-w-2xl">
                  Experienced across international remote pipelines,
                  collaborating with global creative teams and agencies
                  including{" "}
                  {INTERNATIONAL_PARTNERS.map((partner, idx) => (
                    <span key={partner}>
                      <span className="text-hover-ink font-normal">
                        {partner}
                      </span>
                      {idx < INTERNATIONAL_PARTNERS.length - 2
                        ? ", "
                        : idx === INTERNATIONAL_PARTNERS.length - 2
                        ? ", and "
                        : "."}
                    </span>
                  ))}
                </p>

                {/* Production Stack Block */}
                <div className="border-t border-hover-ink/15 pt-7 mt-8">
                  <div className="flex items-baseline justify-between gap-4 mb-4">
                    <h3 className="font-display font-semibold text-lg sm:text-xl tracking-[-0.02em] text-hover-ink">
                      Production Stack
                      <span className="text-hover-gray">.</span>
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-hover-muted">
                      2D · 3D · Rigging · AI
                    </span>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                    {PRODUCTION_STACK.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 py-2 border-b border-hover-ink/10 text-sm sm:text-[15px] text-hover-ink"
                      >
                        <span className="font-mono text-[11px] tabular-nums text-hover-gray">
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
                    <p className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-hover-ink">
                      07<span className="text-hover-gray">+</span>
                    </p>
                    <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-hover-muted mt-1">
                      Years in Motion
                    </p>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-hover-ink">
                      2D<span className="text-hover-gray">/</span>3D
                    </p>
                    <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-hover-muted mt-1">
                      Full Pipeline
                    </p>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-hover-ink">
                      UTC<span className="text-hover-gray">-3</span>
                    </p>
                    <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-hover-muted mt-1">
                      Global Remote
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-hover-muted font-light max-w-2xl">
                  Outside the timeline, I draw inspiration from cinema, video
                  games, and architectural lighting—and spend my favorite hours
                  offline with my wife and daughter.
                </p>
              </motion.div>

              {/* Framed 3D Environment Artwork */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="lg:col-span-5"
              >
                <div className="relative border border-hover-ink/15 bg-hover-obsidian overflow-hidden">
                  <div className="relative aspect-square w-full">
                    <Image
                      src="/images/about-image.png"
                      alt="Personal 3D environment render by Luan Carvalho"
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-hover-muted">
                  <span>Personal 3D Study · Lookdev</span>
                  <span className="text-hover-gray">Hover Studio</span>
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
                  <h3 className="font-display font-medium text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.04] tracking-[-0.035em] text-hover-bone">
                    Let&apos;s make something move
                    <span className="text-hover-gray">.</span>
                  </h3>

                  <p className="mt-5 text-sm sm:text-base text-hover-gray font-light leading-relaxed max-w-md">
                    Available for direct brand commissions, agency bookings, and
                    freelance senior motion support worldwide.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Direct Email + One-Click Copy */}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-hover-gray mb-2">
                      Direct Email
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        onClick={() => trackMetric("Contact Click")}
                        className="font-display text-xl sm:text-2xl tracking-[-0.02em] text-hover-bone hover:text-hover-gray transition-colors underline underline-offset-4 decoration-hover-bone/25"
                      >
                        {CONTACT_INFO.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="px-2.5 py-1 border border-hover-bone/25 font-mono text-[10px] uppercase tracking-[0.14em] text-hover-gray hover:text-hover-bone hover:border-hover-bone/60 transition-colors"
                      >
                        {copiedEmail ? "Copied ✓" : "Copy"}
                      </button>
                    </div>
                  </div>

                  {/* Phone & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-hover-bone/12">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-hover-gray mb-1.5">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        onClick={() => trackMetric("Contact Click")}
                        className="text-sm sm:text-base text-hover-bone hover:text-hover-gray transition-colors"
                      >
                        {CONTACT_INFO.phone}
                      </a>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-hover-gray mb-1.5">
                        Base
                      </p>
                      <p className="text-sm sm:text-base text-hover-bone">
                        {CONTACT_INFO.location}
                      </p>
                    </div>
                  </div>

                  {/* Verified Social Channels (Instagram fixed to @hover.2d) */}
                  <div className="pt-2 border-t border-hover-bone/12">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-hover-gray mb-3">
                      Channels
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {SOCIAL_LINKS.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 border border-hover-bone/20 text-xs font-mono uppercase tracking-[0.12em] text-hover-bone hover:bg-hover-bone hover:text-hover-ink transition-colors"
                        >
                          {renderSocialIcon(link.label)}
                          <span>{link.label}</span>
                          <span className="text-hover-gray normal-case tracking-normal hidden sm:inline">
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
                <span className="h-4 w-px bg-hover-bone/20 hidden sm:inline-block" />
                <p className="font-mono text-[11px] text-hover-gray">
                  © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
                  Luan Carvalho · Hover Studio
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-hover-gray">
                {NAV_ITEMS.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="hover:text-hover-bone transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="text-hover-bone hover:text-hover-gray transition-colors"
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
  );
}
