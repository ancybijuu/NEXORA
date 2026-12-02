
import {
  ArrowRight,
  ArrowUpRight,
  Orbit,
  Layers3,
  Cpu,
  Telescope,
  Sparkles,
  Network,
} from "lucide-react";

function About() {
  // Smooth scrolling to another section
  const scrollTo = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="nexora-about">

      {/* =================================
          ABOUT HERO
      ================================== */}
      <section
        id="about"
        className="about-hero page-section"
      >
        <div className="about-label">
          NEXORA / ABOUT US
        </div>

        <h1>
          Beyond the
          <br />
          <span>known universe.</span>
        </h1>

        <p>
          We explore the intersection of imagination,
          technology and futuristic digital experiences.
          NEXORA is a space where ideas become interactive
          experiences and every layer reveals something new.
        </p>

        <button
          className="primary-button"
          onClick={() => scrollTo("services")}
        >
          EXPLORE OUR SERVICES
          <ArrowUpRight size={18} />
        </button>

        <div className="about-hero-index">
          02 / 06 — OUR STORY
        </div>
      </section>


      {/* =================================
          OUR STORY
      ================================== */}
      <section className="about-story page-section">

        <div className="about-label">
          01 / THE STORY
        </div>

        <div className="about-story-layout">

          <h2>
            An idea beyond
            <br />
            <span>the ordinary.</span>
          </h2>

          <div className="about-story-text">

            <p>
              NEXORA was imagined as a digital universe
              where futuristic engineering meets creative
              exploration.
            </p>

            <p>
              Rather than presenting technology as
              something static, NEXORA transforms it into
              an experience. Visitors can explore objects,
              uncover internal structures and discover
              how individual elements form a larger system.
            </p>

            <p>
              Every detail is designed to create curiosity,
              encourage discovery and make technology
              feel alive.
            </p>

          </div>
        </div>
      </section>


      {/* =================================
          OUR VISION
      ================================== */}
      <section className="about-vision page-section">

        <div className="about-label">
          02 / OUR VISION
        </div>

        <h2>
          Technology is not
          <br />
          just what we see.
          <br />
          It's what we <span>discover.</span>
        </h2>

        <p>
          Our vision is to create immersive digital
          environments that make complex ideas easier
          to explore through visual storytelling,
          interactive interfaces and 3D technology.
        </p>

        <div className="about-vision-statement">

          <span>OUR BELIEF</span>

          <h3>
            Curiosity creates
            <br />
            <span>new possibilities.</span>
          </h3>

        </div>
      </section>


      {/* =================================
          OUR MISSION
      ================================== */}
      <section className="about-mission page-section">

        <div className="about-label">
          03 / OUR MISSION
        </div>

        <h2>
          Turning imagination
          <br />
          into <span>experience.</span>
        </h2>

        <div className="about-mission-grid">

          <article>
            <Telescope size={28} />

            <h3>Explore</h3>

            <p>
              Build experiences that encourage visitors
              to look deeper and discover what lies beneath
              the surface.
            </p>
          </article>

          <article>
            <Sparkles size={28} />

            <h3>Create</h3>

            <p>
              Combine creativity, motion and visual
              storytelling to create memorable interfaces.
            </p>
          </article>

          <article>
            <Network size={28} />

            <h3>Connect</h3>

            <p>
              Bring design, engineering and technology
              together into one connected digital universe.
            </p>
          </article>

        </div>
      </section>


      {/* =================================
          OUR VALUES
      ================================== */}
      <section className="about-values page-section">

        <div className="about-label">
          04 / WHAT DEFINES US
        </div>

        <h2>
          Built around <span>possibilities.</span>
        </h2>

        <div className="about-cards">

          <article className="about-card">
            <Orbit size={30} />

            <h3>Exploration</h3>

            <p>
              Discover new dimensions through interactive
              digital experiences and visual experimentation.
            </p>

            <span>01 / EXPLORE</span>
          </article>

          <article className="about-card">
            <Layers3 size={30} />

            <h3>Innovation</h3>

            <p>
              Explore hidden layers, structures and
              futuristic concepts through creative thinking.
            </p>

            <span>02 / INNOVATE</span>
          </article>

          <article className="about-card">
            <Cpu size={30} />

            <h3>Technology</h3>

            <p>
              Combine modern web technologies with
              immersive 3D environments and interaction.
            </p>

            <span>03 / ENGINEER</span>
          </article>

        </div>
      </section>


      {/* =================================
          TECHNOLOGY
      ================================== */}
      <section className="about-technology page-section">

        <div className="about-label">
          05 / TECHNOLOGY BEHIND NEXORA
        </div>

        <h2>
          Powered by <span>technology.</span>
        </h2>

        <p>
          NEXORA combines modern frontend development,
          real-time 3D rendering and animation to create
          an immersive browser-based experience.
        </p>

        <div className="technology-list">
          <span>REACT</span>
          <span>JAVASCRIPT</span>
          <span>THREE.JS</span>
          <span>REACT THREE FIBER</span>
          <span>GSAP</span>
          <span>CSS</span>
        </div>
      </section>


      {/* =================================
          FINAL CTA
      ================================== */}
      <section className="about-footer page-section">

        <div className="about-label">
          06 / CONTINUE EXPLORING
        </div>

        <h2>
          The next dimension
          <br />
          starts <span>here.</span>
        </h2>

        <button
          className="primary-button"
          onClick={() => scrollTo("services")}
        >
          DISCOVER WHAT'S NEXT
          <ArrowRight size={18} />
        </button>

      </section>

    </div>
  );
}

export default About;
