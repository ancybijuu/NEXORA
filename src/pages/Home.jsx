
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Activity,
  Layers3,
  Orbit,
} from "lucide-react";

function Home() {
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
    <div className="nexora-home">

      {/* =================================
          HOME HERO SECTION
      ================================== */}
      <section
        id="home"
        className="home-hero page-section"
      >
        <div className="home-grid"></div>

        <div className="home-content">

          <div className="home-label">
            <span className="status-dot"></span>
            NEXORA / NEXT GENERATION SYSTEM
          </div>

          <h1>
            Beyond
            <br />
            the ordinary<span>.</span>
          </h1>

          <p className="home-description">
            Enter a universe of futuristic engineering,
            hidden structures and interactive digital
            experiences.
          </p>

          {/* HERO BUTTONS */}
          <div className="home-buttons">

            <button
              className="primary-button"
              onClick={() => scrollTo("discover")}
            >
              EXPLORE SYSTEM
              <ArrowUpRight size={18} />
            </button>

            <button
              className="secondary-button"
              onClick={() => scrollTo("about")}
            >
              DISCOVER NEXORA
              <ArrowRight size={17} />
            </button>

          </div>

          {/* HOME STATS */}
          <div className="home-stats">

            <div>
              <Activity size={18} />
              <span>LIVE SYSTEM</span>
            </div>

            <div>
              <Layers3 size={18} />
              <span>HIDDEN STRUCTURES</span>
            </div>

            <div>
              <Orbit size={18} />
              <span>3D EXPERIENCE</span>
            </div>

          </div>

        </div>

        {/* REACTOR CAPTION */}
        <div className="home-visual-caption">
          <span>OBJECT 001</span>
          <span>ENERGY CORE / ACTIVE</span>
          <span>3D SYSTEM</span>
        </div>

        {/* SCROLL BUTTON */}
        <button
          className="home-scroll"
          onClick={() => scrollTo("about")}
        >
          <ArrowDown size={17} />
          SCROLL TO EXPLORE
        </button>

        <div className="home-index">
          01 <span>/</span> 06
        </div>

      </section>


      {/* =================================
          HOME INTRODUCTION SECTION
      ================================== */}
      <section className="home-intro page-section">

        <div className="section-label">
          01 / INTRODUCTION
        </div>

        <div className="home-intro-content">

          <h2>
            A new dimension
            <br />
            of <span>exploration.</span>
          </h2>

          <p>
            NEXORA is an experimental digital universe
            built around futuristic objects, interactive
            technology and the exploration of hidden
            mechanical structures.

            Every layer reveals a new possibility.
            Every component has a purpose.
            Every interaction takes you deeper into
            the system.
          </p>

          <button
            className="home-text-link"
            onClick={() => scrollTo("about")}
          >
            EXPLORE OUR STORY
            <ArrowUpRight size={17} />
          </button>

        </div>

      </section>


      {/* =================================
          DISCOVERY PREVIEW SECTION
      ================================== */}
      <section className="home-explore page-section">

        <div className="section-label">
          02 / EXPLORE THE SYSTEM
        </div>

        <div className="home-explore-content">

          <h2>
            Look beyond
            <br />
            the <span>surface.</span>
          </h2>

          <p>
            Discover the components, systems and
            technologies that bring the NEXORA universe
            to life. Explore Object 001 and reveal
            the engineering hidden inside.
          </p>

          <button
            className="primary-button"
            onClick={() => scrollTo("discover")}
          >
            ENTER DISCOVERY
            <ArrowUpRight size={18} />
          </button>

        </div>

        <div className="home-explore-footer">
          <span>OBJECT 001</span>
          <span>BEYOND THE VISIBLE</span>
          <span>SCROLL TO CONTINUE</span>
        </div>

      </section>

    </div>
  );
}

export default Home;
