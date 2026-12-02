
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function TextAnimations() {
  useEffect(() => {
    // Respect the user's reduced-motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const textElements = gsap.utils.toArray(
        [
          "main.page-content h1",
          "main.page-content h2",
          "main.page-content h3",
          "main.page-content h4",
          "main.page-content p",
          "main.page-content .section-label",
          "main.page-content .eyebrow"
        ].join(",")
      );

      textElements.forEach((element) => {
        // Prevent duplicate animation of nested text
        if (element.closest(".no-text-animation")) return;

        gsap.fromTo(
          element,
          {
            opacity: 0,
            y: 28
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true
            }
          }
        );
      });

      // Refresh after the page content has been laid out
      ScrollTrigger.refresh();
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}

export default TextAnimations;
