
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function TextAnimations() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // ==================================
      // 1. HEADING MASK + SLIDE REVEAL
      // ==================================

      const headings = gsap.utils.toArray(
        [
          ".page-content h1",
          ".page-content h2",
          ".page-content h3",
          ".page-content h4",
          ".page-content .section-label",
          ".page-content .eyebrow",
        ].join(",")
      );

      headings.forEach((element) => {
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            y: 35,
            clipPath: "inset(0 0 100% 0)",
          },
          {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0 0 0% 0)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // ==================================
      // 2. PARAGRAPH FADE REVEAL
      // ==================================

      const paragraphs = gsap.utils.toArray(
        ".page-content p"
      );

      paragraphs.forEach((element) => {
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            y: 22,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // ==================================
      // 3. CARD REVEAL ANIMATIONS
      // ==================================

      const cards = gsap.utils.toArray(
        [
          ".service-card",
          ".project-card",
          ".component-card",
          ".value-card",
          ".feature-card",
        ].join(",")
      );

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            autoAlpha: 0,
            y: 35,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // ==================================
      // 4. REFRESH SCROLL TRIGGERS
      // ==================================

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });

    return () => {
      media.revert();
    };
  }, []);

  return null;
}

export default TextAnimations;
