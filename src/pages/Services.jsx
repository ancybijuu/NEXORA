
import { useState } from "react";
import {
  Box,
  Code2,
  Layers3,
  Monitor,
  Cpu,
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  X,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Box,
    title: "3D Experiences",
    description:
      "Explore immersive three-dimensional environments and interactive digital objects.",
    details:
      "We create visually rich 3D environments that bring digital concepts to life. From detailed objects to cinematic scenes, every element is designed to encourage exploration.",
    capabilities: [
      "3D Object Design",
      "Real-time Rendering",
      "Immersive Environments",
    ],
    project: "Object 001 — Reactor Experience",
  },
  {
    number: "02",
    icon: Code2,
    title: "Creative Development",
    description:
      "Build modern digital experiences using creative frontend technologies.",
    details:
      "Creative development combines strong engineering with imaginative interfaces. We use modern web technologies to build responsive and engaging digital experiences.",
    capabilities: [
      "React Development",
      "Frontend Engineering",
      "Responsive Interfaces",
    ],
    project: "NEXORA — Digital Universe",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Interactive Systems",
    description:
      "Discover hidden structures, expandable components and layered interfaces.",
    details:
      "We turn static interfaces into interactive systems. Visitors can reveal layers, inspect components and explore information through meaningful interactions.",
    capabilities: [
      "Interactive Components",
      "Layered Interfaces",
      "Motion Interaction",
    ],
    project: "Explore Layers — Object 001",
  },
  {
    number: "04",
    icon: Monitor,
    title: "Digital Experiences",
    description:
      "Experience futuristic interfaces designed for the modern web.",
    details:
      "We focus on visual storytelling, intuitive navigation and polished responsive design to create a consistent experience across different screen sizes.",
    capabilities: [
      "UI Design",
      "UX Structure",
      "Visual Storytelling",
    ],
    project: "NEXORA — Interface System",
  },
  {
    number: "05",
    icon: Cpu,
    title: "Technology Exploration",
    description:
      "Experiment with modern technologies and new possibilities for the web.",
    details:
      "We explore how emerging web technologies, real-time graphics and animation can work together to create new kinds of browser experiences.",
    capabilities: [
      "Three.js",
      "React Three Fiber",
      "GSAP Animation",
    ],
    project: "Reactor Motion System",
  },
];

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  // Smooth scrolling
  const scrollTo = (id) => {
    const section = document.getElementById(id);

    if (section) {
      setSelectedService(null);

      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Open or close service details
  const toggleService = (number) => {
    setSelectedService((current) =>
      current === number ? null : number
    );
  };

  return (
    <div className="nexora-services">

      {/* SERVICES HERO */}
      <section
        id="services"
        className="service-hero page-section"
      >
        <span className="page-label">
          NEXORA / SERVICES
        </span>

        <h1>
          Engineering
          <br />
          <span>new possibilities.</span>
        </h1>

        <p>
          Discover the technologies, creative ideas and
          interactive systems behind the NEXORA digital
          universe.
        </p>

        <button
          className="service-scroll-button"
          type="button"
          onClick={() => scrollTo("service-list")}
        >
          EXPLORE OUR CAPABILITIES
          <ArrowDown size={17} />
        </button>
      </section>


      {/* SERVICE CARDS */}
      <section
        id="service-list"
        className="service-list page-section"
      >
        <span className="page-label">
          01 / WHAT WE EXPLORE
        </span>

        <h2>
          Our capabilities<span>.</span>
        </h2>

        <p className="service-intro">
          Every service represents a different layer
          of the NEXORA experience. Select a capability
          to explore it further.
        </p>

        <div className="service-grid">

          {services.map((service) => {
            const Icon = service.icon;

            const isSelected =
              selectedService === service.number;

            const detailsId = `service-details-${service.number}`;

            return (
              <article
                className={`service-card ${
                  isSelected ? "service-card-active" : ""
                }`}
                key={service.number}
              >

                <button
                  className="service-card-trigger"
                  type="button"
                  onClick={() =>
                    toggleService(service.number)
                  }
                  aria-expanded={isSelected}
                  aria-controls={detailsId}
                >
                  <div className="service-card-top">
                    <span>{service.number}</span>
                    <Icon size={28} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="service-card-action">
                    {isSelected
                      ? "CLOSE DETAILS"
                      : "EXPLORE SERVICE"}

                    {isSelected ? (
                      <X size={16} />
                    ) : (
                      <ArrowUpRight size={16} />
                    )}
                  </div>
                </button>

                {isSelected && (
                  <div
                    className="service-details"
                    id={detailsId}
                  >
                    <span className="service-detail-label">
                      SERVICE OVERVIEW
                    </span>

                    <p>{service.details}</p>

                    <span className="service-detail-label">
                      KEY CAPABILITIES
                    </span>

                    <ul>
                      {service.capabilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="service-related-project">
                      <span>RELATED PROJECT</span>
                      <strong>{service.project}</strong>
                    </div>

                    <button
                      className="service-project-link"
                      type="button"
                      onClick={() => scrollTo("projects")}
                    >
                      VIEW PROJECTS
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

              </article>
            );
          })}

        </div>
      </section>


      {/* SERVICE PROCESS */}
      <section className="service-process page-section">

        <span className="page-label">
          02 / OUR APPROACH
        </span>

        <h2>
          From concept
          <br />
          to <span>experience.</span>
        </h2>

        <div className="service-process-grid">

          <div>
            <span>01</span>
            <h3>Imagine</h3>
            <p>
              Start with an idea and explore its possibilities.
            </p>
          </div>

          <div>
            <span>02</span>
            <h3>Design</h3>
            <p>
              Shape the visual language and interaction.
            </p>
          </div>

          <div>
            <span>03</span>
            <h3>Develop</h3>
            <p>
              Build the experience using modern technology.
            </p>
          </div>

          <div>
            <span>04</span>
            <h3>Discover</h3>
            <p>
              Bring the final experience to life.
            </p>
          </div>

        </div>
      </section>


      {/* SERVICES CTA */}
      <section className="service-cta page-section">

        <span className="page-label">
          03 / CONTINUE EXPLORING
        </span>

        <h2>
          Ready to explore
          <br />
          <span>what's inside?</span>
        </h2>

        <button
          className="primary-button"
          type="button"
          onClick={() => scrollTo("discover")}
        >
          EXPLORE THE SYSTEM
          <ArrowUpRight size={18} />
        </button>

      </section>

    </div>
  );
}

export default Services;
