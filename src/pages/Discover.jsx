
import { useState } from "react";
import {
  Atom,
  CircleDot,
  Layers3,
  Zap,
  Shield,
  Radio,
  Orbit,
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import ComponentPreview from "../components/ComponentPreview";

const components = [
  {
    id: "nexus",
    name: "Nexus Core",
    category: "CENTRAL ENERGY UNIT",
    description:
      "The central element of Object 001. It represents the primary energy source that powers the entire reactor system.",
    purpose:
      "Generates and stabilizes the core energy field, connecting all major reactor systems.",
    icon: Atom,
  },
  {
    id: "shell",
    name: "Quantum Shell",
    category: "PROTECTIVE STRUCTURE",
    description:
      "A multi-layer protective structure surrounding the central reactor and its sensitive internal components.",
    purpose:
      "Protects the inner systems and maintains the structural integrity of the reactor.",
    icon: CircleDot,
  },
  {
    id: "plasma",
    name: "Plasma Reactor",
    category: "ENERGY GENERATION",
    description:
      "A conceptual plasma chamber designed to represent the reactor's high-energy generation system.",
    purpose:
      "Represents the generation and controlled release of energy within Object 001.",
    icon: Zap,
  },
  {
    id: "crystal",
    name: "Energy Crystal",
    category: "ENERGY STORAGE",
    description:
      "A crystalline energy element positioned at the heart of the reactor. Its luminous structure represents stored energy.",
    purpose:
      "Stores and stabilizes energy before it is distributed through the reactor.",
    icon: Atom,
  },
  {
    id: "conductor",
    name: "Flux Conductor",
    category: "ENERGY TRANSMISSION",
    description:
      "A network of connected conductive pathways linking the reactor's central unit to its outer systems.",
    purpose:
      "Represents the transfer of energy between the reactor's individual components.",
    icon: Zap,
  },
  {
    id: "stabilizer",
    name: "Stabilizer Rings",
    category: "FIELD STABILIZATION",
    description:
      "A series of precision-engineered rings arranged around the energy core.",
    purpose:
      "Maintains the balance and alignment of the reactor's energy field.",
    icon: Orbit,
  },
  {
    id: "armor",
    name: "Armor Framework",
    category: "STRUCTURAL SUPPORT",
    description:
      "An assembly of protective panels arranged around the reactor's internal structure.",
    purpose:
      "Provides mechanical support and protects the reactor's internal systems.",
    icon: Shield,
  },
  {
    id: "antenna",
    name: "Signal Antenna",
    category: "SIGNAL INTERFACE",
    description:
      "An external communication element designed to represent the reactor's signal and monitoring interface.",
    purpose:
      "Represents system communication, monitoring and external connectivity.",
    icon: Radio,
  },
];

function Discover() {
  const [selected, setSelected] = useState(0);

  const current = components[selected];
  const SelectedIcon = current.icon;

  // Smooth scrolling
  const scrollTo = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Select previous component
  const previousComponent = () => {
    setSelected((current) =>
      current === 0 ? components.length - 1 : current - 1
    );
  };

  // Select next component
  const nextComponent = () => {
    setSelected((current) =>
      current === components.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="nexora-discover">

      {/* DISCOVER HERO */}
      <section
        id="discover"
        className="discover-hero page-section"
      >
        <span className="page-label">
          NEXORA / OBJECT 001
        </span>

        <h1>
          Discover what
          <br />
          lies <span>within.</span>
        </h1>

        <p>
          Every structure has a story. Explore the
          components, hidden systems and engineering
          concepts of the NEXORA reactor.
        </p>

        <button
          className="discover-scroll-button"
          type="button"
          onClick={() => scrollTo("discover-system")}
        >
          EXPLORE THE LAYERS
          <ArrowDown size={17} />
        </button>

        <div className="discover-object-code">
          OBJECT 001 / REACTOR ASSEMBLY
        </div>
      </section>


      {/* INTERACTIVE COMPONENT EXPLORER */}
      <section
        id="discover-system"
        className="discover-system page-section"
      >
        <div className="discover-heading">

          <span className="page-label">
            01 / SYSTEM COMPONENTS
          </span>

          <h2>
            Explore the <span>layers.</span>
          </h2>

          <p>
            Select a component to reveal its individual
            structure and understand its role inside Object 001.
          </p>

        </div>


        <div className="discover-layout">

          {/* COMPONENT LIST */}
          <div className="component-list">

            <div className="component-list-heading">
              <span>COMPONENT INDEX</span>
              <span>08 UNITS</span>
            </div>

            {components.map((component, index) => {
              const Icon = component.icon;

              return (
                <button
                  key={component.id}
                  type="button"
                  className={
                    selected === index
                      ? "component-item selected"
                      : "component-item"
                  }
                  onClick={() => setSelected(index)}
                  aria-pressed={selected === index}
                  aria-label={`Inspect ${component.name}`}
                >
                  <Icon size={20} />

                  <span>{component.name}</span>

                  <span className="component-number">
                    0{index + 1}
                  </span>
                </button>
              );
            })}

            <div className="component-list-footer">
              SELECT A UNIT TO INSPECT
            </div>

          </div>


          {/* 3D COMPONENT FIGURE */}
          <div className="component-visual-panel">

            <div className="component-visual-top">
              <span>3D COMPONENT VIEW</span>

              <span className="component-live">
                <span></span> LIVE RENDER
              </span>
            </div>

            <div className="component-visual-stage">

              <div className="component-orbit-ring"></div>

              <ComponentPreview
                type={current.id}
              />

              <div className="component-visual-index">
                UNIT / 0{selected + 1}
              </div>

            </div>

            <div className="component-visual-bottom">
              <span>OBJECT 001</span>
              <span>{current.name.toUpperCase()}</span>
            </div>

            {/* COMPONENT NAVIGATION */}
            <div className="component-navigation">

              <button
                type="button"
                onClick={previousComponent}
                aria-label="Previous component"
              >
                <ChevronLeft size={18} />
              </button>

              <span>
                {String(selected + 1).padStart(2, "0")}
                {" / "}
                {String(components.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={nextComponent}
                aria-label="Next component"
              >
                <ChevronRight size={18} />
              </button>

            </div>

          </div>


          {/* COMPONENT INFORMATION */}
          <div
            className="component-detail"
            key={current.id}
            aria-live="polite"
          >

            <div className="detail-topline">
              <span>COMPONENT INFORMATION</span>
              <SelectedIcon size={22} />
            </div>

            <span className="page-label">
              {current.category}
            </span>

            <h2>{current.name}</h2>

            <p>{current.description}</p>

            <div className="component-purpose">
              <span>PRIMARY FUNCTION</span>
              <p>{current.purpose}</p>
            </div>

            <div className="detail-footer">
              <Layers3 size={17} />
              NEXORA / INTERNAL STRUCTURE
            </div>

          </div>

        </div>
      </section>


      {/* SYSTEM OVERVIEW */}
      <section className="discover-overview page-section">

        <span className="page-label">
          02 / SYSTEM OVERVIEW
        </span>

        <h2>
          Every layer has
          <br />
          a <span>purpose.</span>
        </h2>

        <p>
          Object 001 is presented as a connected system.
          Each individual component represents a different
          role, while together they form one unified reactor.
        </p>

        <div className="discover-overview-footer">
          <span>08 COMPONENTS</span>
          <span>01 CONNECTED SYSTEM</span>
          <span>ENDLESS POSSIBILITIES</span>
        </div>

      </section>


      {/* NEXT SECTION */}
      <section className="discover-footer page-section">

        <span className="page-label">
          03 / CONTINUE THE JOURNEY
        </span>

        <h2>
          From components
          <br />
          to <span>creation.</span>
        </h2>

        <button
          className="primary-button"
          type="button"
          onClick={() => scrollTo("projects")}
        >
          VIEW PROJECTS
          <ArrowUpRight size={18} />
        </button>

      </section>

    </div>
  );
}

export default Discover;
