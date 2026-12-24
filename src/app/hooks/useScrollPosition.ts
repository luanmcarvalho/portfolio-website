import { useState, useEffect, useRef } from "react";

const SECTION_IDS = ["reel", "work", "craft", "about", "contact"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useScrollPosition() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId>("reel");
  const [isScrolled, setIsScrolled] = useState(false);

  const rafRef = useRef<number | null>(null);
  const lastProgressRef = useRef(-1);
  const lastScrolledRef = useRef(false);
  const lastSectionRef = useRef<SectionId>("reel");

  useEffect(() => {
    const update = () => {
      rafRef.current = null;
      const totalScroll =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const currentScroll = window.scrollY;

      const nextScrolled = currentScroll > 24;
      if (nextScrolled !== lastScrolledRef.current) {
        lastScrolledRef.current = nextScrolled;
        setIsScrolled(nextScrolled);
      }

      const rawProgress =
        totalScroll > 0
          ? Math.min(1, Math.max(0, currentScroll / totalScroll))
          : 0;
      const quantizedProgress = Math.round(rawProgress * 1000) / 1000;
      if (quantizedProgress !== lastProgressRef.current) {
        lastProgressRef.current = quantizedProgress;
        setScrollProgress(quantizedProgress);
      }

      const triggerPoint = currentScroll + window.innerHeight * 0.35;
      let nextSection: SectionId = "reel";
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && triggerPoint >= el.offsetTop) {
          nextSection = id;
          break;
        }
      }
      if (nextSection !== lastSectionRef.current) {
        lastSectionRef.current = nextSection;
        setActiveSection(nextSection);
      }
    };

    const handleScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return { scrollProgress, activeSection, isScrolled };
}
