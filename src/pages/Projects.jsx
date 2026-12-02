
import { useState } from "react";
import {
  ArrowUpRight,
  Box,
  Orbit,
  Layers3,
  Cpu,
  Zap,
  Shield,
  Atom,
  ChevronDown,
  ChevronUp,
  CircleDot,
  Radio,
} from "lucide-react";

function Projects() {
  const [openProject, setOpenProject] = useState(null);

  const projects = [
    {
      number: "01",
      title: "NEXORA Reactor",
      category: "INTERACTIVE 3D EXPERIENCE",
      description:
        "A futuristic energy reactor featuring multiple mechanical layers, advanced energy systems and a central power core.",
      icon: <Orbit size={30} />,
      status: "IN DEVELOPMENT",
      components: [
        {
          name: "Nexus Core",
          type: "CENTRAL ENERGY UNIT",
          description:
            "The central power source of the reactor. It generates and distributes energy throughout the entire system.",
          icon: <Atom />,
        },
        {
          name: "Plasma Chamber",
          type: "ENERGY CONTAINMENT",
          description:
            "A containment chamber designed to hold and stabilize the reactor's high-energy plasma.",
          icon: <Zap />,
        },
        {
          name: "Stabilizer Rings",
          type: "STABILITY SYSTEM",
          description:
            "Circular structures that maintain the balance and stability of the reactor core.",
          icon: <CircleDot />,
        },
        {
          name: "Quantum Shell",
          type: "PROTECTIVE LAYER",
          description:
            "An outer protective structure surrounding the central reactor system.",
          icon: <Shield />,
        },
        {
          name: "Armor Framework",
          type: "STRUCTURAL SUPPORT",
          description:
            "A mechanical support framework that protects and connects the reactor's internal components.",
          icon: <Layers3 />,
        },
        {
          name: "Flux Conductor",
          type: "ENERGY DISTRIBUTION",
          description:
            "A network of energy pathways that connects the core with the surrounding systems.",
          icon: <Cpu />,
        },
      ],
      layers: [
        "Central Energy Layer",
        "Plasma Containment Layer",
        "Stabilization Layer",
        "Protective Shell Layer",
        "Outer Armor Layer",
      ],
    },
    {
      number: "02",
      title: "Digital Structures",
      category: "3D VISUALIZATION",
      description:
        "An exploration of abstract objects, mechanical forms and futuristic structures through layered 3D visualization.",
      icon: <Box size={30} />,
      status: "CONCEPT",
      components: [
        {
          name: "Geometric Forms",
          type: "BASE STRUCTURE",
          description:
            "Fundamental geometric objects that form the foundation of each digital structure.",
          icon: <Box />,
        },
        {
          name: "Mechanical Elements",
          type: "MOVING STRUCTURES",
          description:
            "Mechanical parts that bring motion and complexity to the visual system.",
          icon: <Cpu />,
        },
        {
          name: "Energy Details",
          type: "VISUAL EFFECTS",
          description:
            "Glowing details and energy effects that enhance the futuristic appearance.",
          icon: <Zap />,
        },
        {
          name: "Outer Framework",
          type: "STRUCTURAL LAYER",
          description:
            "The outer framework that connects and supports the different geometric forms.",
          icon: <Layers3 />,
        },
      ],
      layers: [
        "Foundation Geometry",
        "Mechanical Structure",
        "Internal Details",
        "Energy Effects",
        "Outer Framework",
      ],
    },
    {
      number: "03",
      title: "Layer Explorer",
      category: "INTERACTIVE INTERFACE",
      description:
        "A concept for discovering complex systems through expandable visual layers and organized component structures.",
      icon: <Layers3 size={30} />,
      status: "CONCEPT",
      components: [
        {
          name: "Layer Controller",
          type: "INTERACTION SYSTEM",
          description:
            "Controls the visibility and selection of individual layers.",
          icon: <Cpu />,
        },
        {
          name: "Component Viewer",
          type: "VISUAL EXPLORATION",
          description:
            "Displays individual components and their structural details.",
          icon: <Box />,
        },
        {
          name: "Structure Navigator",
          type: "NAVIGATION SYSTEM",
          description:
            "Helps users move between different layers and component groups.",
          icon: <Orbit />,
        },
        {
          name: "Information Panel",
          type: "DETAIL SYSTEM",
          description:
            "Displays descriptions and information about the selected component.",
          icon: <Radio />,
        },
      ],
      layers: [
        "Base Layer",
        "Component Layer",
        "Structure Layer",
        "Interaction Layer",
        "Information Layer",
      ],
    },
  ];

  // Toggle project details
  const toggleProject = (number) => {
    setOpenProject((current) =>
      current === number ? null : number
    );
  };

  // Smooth navigation
  const scrollTo = (id) => {
    const section = document.getElementById(id);

    if (section) {
      setOpenProject(null);

      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="nexora-projects">

      {/* PROJECT HERO */}
      <section
        className="projects-hero page-section"
        id="projects"
      >
        <span className="page-label">
          NEXORA / PROJECT ARCHIVE
        </span>

        <h1>
          Ideas into
          <br />
          <span>experiences.</span>
        </h1>

        <p>
          Explore the concepts, technologies and structures
          behind the NEXORA universe. Open a project to
          discover what exists beneath its surface.
        </p>
      </section>


      {/* PROJECT LIST */}
      <section className="projects-list page-section">

        <span className="page-label">
          01 / SELECTED WORKS
        </span>

        <h2>
          Explore our projects<span>.</span>
        </h2>

        <p className="projects-intro">
          Select a project to explore its internal components,
          structural layers and system architecture.
        </p>

        <div className="projects-archive-count">
          <span>AVAILABLE PROJECTS</span>
          <strong>03 / 03</strong>
        </div>

        <div className="projects-grid">

          {projects.map((project) => {
            const isOpen = openProject === project.number;
            const detailsId = `project-details-${project.number}`;

            return (
              <article
                className={`project-card ${
                  isOpen ? "active" : ""
                }`}
                key={project.number}
              >

                {/* PROJECT HEADER */}
                <button
                  type="button"
                  className="project-card-trigger"
                  onClick={() =>
                    toggleProject(project.number)
                  }
                  aria-expanded={isOpen}
                  aria-controls={detailsId}
                >

                  <div className="project-card-top">
                    <span>
                      {project.number} / PROJECT
                    </span>

                    {project.icon}
                  </div>

                  <span className="page-label">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-card-bottom">

                    <span className="project-status">
                      {project.status}
                    </span>

                    <span className="project-open-label">
                      {isOpen
                        ? "CLOSE PROJECT"
                        : "EXPLORE PROJECT"}

                      {isOpen ? (
                        <ChevronUp size={17} />
                      ) : (
                        <ChevronDown size={17} />
                      )}
                    </span>

                  </div>

                </button>


                {/* EXPANDED DETAILS */}
                {isOpen && (
                  <div
                    className="project-expanded"
                    id={detailsId}
                  >

                    <div className="project-detail-heading">

                      <span className="page-label">
                        {project.number} / SYSTEM BREAKDOWN
                      </span>

                      <h4>
                        Inside the <span>system.</span>
                      </h4>

                      <p>
                        Explore the individual components
                        and structural layers of this project.
                      </p>

                    </div>


                    {/* CORE COMPONENTS */}
                    <div className="project-detail-section">

                      <div className="project-section-title">
                        <Cpu size={19} />
                        <h5>CORE COMPONENTS</h5>
                      </div>

                      <div className="project-components-grid">

                        {project.components.map((component, index) => (
                          <div
                            className="project-component"
                            key={component.name}
                          >

                            <div className="component-number">
                              0{index + 1}
                            </div>

                            <div className="component-icon">
                              {component.icon}
                            </div>

                            <span className="component-type">
                              {component.type}
                            </span>

                            <h6>{component.name}</h6>

                            <p>{component.description}</p>

                          </div>
                        ))}

                      </div>
                    </div>


                    {/* STRUCTURAL LAYERS */}
                    <div className="project-detail-section">

                      <div className="project-section-title">
                        <Layers3 size={19} />
                        <h5>STRUCTURAL LAYERS</h5>
                      </div>

                      <div className="project-layers">

                        {project.layers.map((layer, index) => (
                          <div
                            className="project-layer"
                            key={layer}
                          >

                            <span className="layer-number">
                              0{index + 1}
                            </span>

                            <div className="layer-indicator">
                              <span />
                            </div>

                            <span className="layer-name">
                              {layer}
                            </span>

                            <Layers3 size={17} />

                          </div>
                        ))}

                      </div>
                    </div>


                    {/* PROJECT FOOTER */}
                    {project.number === "01" && (
                      <button
                        type="button"
                        className="project-discover-link"
                        onClick={() => scrollTo("discover")}
                      >
                        EXPLORE REACTOR COMPONENTS
                        <ArrowUpRight size={18} />
                      </button>
                    )}

                  </div>
                )}

              </article>
            );
          })}

        </div>
      </section>

    </div>
  );
}

export default Projects;
