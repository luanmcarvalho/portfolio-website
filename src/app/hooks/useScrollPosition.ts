import { useState, useEffect } from "react";

const SECTION_IDS = ["reel", "work", "craft", "about", "contact"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useScrollPosition() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId>("reel");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const currentScroll = window.scrollY;

      setIsScrolled(currentScroll > 24);
      setScrollProgress(
        totalScroll > 0
          ? Math.min(100, Math.max(0, (currentScroll / totalScroll) * 100))
          : 0
      );

      const triggerPoint = currentScroll + window.innerHeight * 0.35;

      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && triggerPoint >= el.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { scrollProgress, activeSection, isScrolled };
}
