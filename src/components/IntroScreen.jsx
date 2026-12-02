
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Plus } from "lucide-react";

import Scene from "../three/Scene";

function IntroScreen({ onEnter }) {
  const introRef = useRef(null);
  const explosionRef = useRef({ value: 0.08 });
  const [entering, setEntering] = useState(false);

  // Gentle reactor animation
  useEffect(() => {
    const animation = gsap.to(explosionRef.current, {
      value: 0.16,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => animation.kill();
  }, []);

  // Cinematic entrance animation
  useEffect(() => {
    const context = gsap.context(() => {
      gsap.timeline()
        .from(".intro-eyebrow", {
          opacity: 0,
          y: 15,
          duration: 0.8,
        })
        .from(".intro-title", {
          opacity: 0,
          y: 35,
          duration: 1.2,
          ease: "power3.out",
        }, "-=0.3")
        .from(".intro-tagline", {
          opacity: 0,
          y: 15,
          duration: 0.8,
        }, "-=0.5")
        .from(".intro-description", {
          opacity: 0,
          y: 15,
          duration: 0.7,
        }, "-=0.4")
        .from(".intro-enter", {
          opacity: 0,
          y: 15,
          duration: 0.7,
        }, "-=0.2");
    }, introRef);

    return () => context.revert();
  }, []);

  // Enter the main website
  const handleEnter = () => {
    if (entering || !introRef.current) return;

    setEntering(true);

    gsap.to(introRef.current, {
      opacity: 0,
      scale: 1.03,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        onEnter();
      },
    });
  };

  return (
    <section className="nexora-intro" ref={introRef}>

      <div className="intro-grid"></div>
      <div className="intro-glow intro-glow-cyan"></div>
      <div className="intro-glow intro-glow-orange"></div>

      {/* 3D Reactor */}
      <div className="intro-reactor">
        <Scene
          explosionRef={explosionRef}
          interactive={false}
        />
      </div>

      <div className="intro-overlay"></div>

      {/* Header */}
      <header className="intro-header">

        <div className="intro-brand">
          <span className="brand-symbol">N</span>
          <span>NEXORA</span>
        </div>

        <div className="intro-header-label">
          DIGITAL EXPERIENCE / 001
        </div>

        <div className="intro-status">
          <span></span>
          SYSTEM ONLINE
        </div>

      </header>

      {/* Main content */}
      <main className="intro-content">

        <div className="intro-eyebrow">
          <span className="intro-line"></span>
          THE FUTURE STARTS HERE
          <span className="intro-line"></span>
        </div>

        <h1 className="intro-title">
          NEXORA
          <span className="intro-plus">
            <Plus size={25} />
          </span>
        </h1>

        <div className="intro-tagline">
          <span>BEYOND</span>
          <span className="tagline-highlight">ORDINARY.</span>
        </div>

        <p className="intro-description">
          Explore a new dimension of digital experiences.
          Discover technology, creativity and innovation
          beyond conventional boundaries.
        </p>

        {/* ENTER BUTTON */}
        <button
          type="button"
          className="intro-enter"
          onClick={handleEnter}
          disabled={entering}
        >
          <span>
            {entering ? "ENTERING..." : "ENTER EXPERIENCE"}
          </span>
          <ArrowRight size={18} />
        </button>

        <div className="intro-caption">
          AN INTERACTIVE DIGITAL UNIVERSE
        </div>

      </main>

      {/* Footer */}
      <footer className="intro-footer">
        <span>EST. INNOVATION</span>
        <span>SCROLL LESS. EXPLORE MORE.</span>
        <span>© NEXORA 2026</span>
      </footer>

    </section>
  );
}

export default IntroScreen;
