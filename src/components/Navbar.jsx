
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const links = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Discover", id: "discover" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  // Smooth scrolling
  const scrollToSection = (event, sectionId) => {
    event.preventDefault();

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setActiveSection(sectionId);
    }

    setMenuOpen(false);
  };

  // Detect the currently visible section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    links.forEach((link) => {
      const section = document.getElementById(link.id);

      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  // Close mobile menu with Escape
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav className="navbar">
      {/* LOGO */}
      <a
        href="#home"
        className="logo"
        onClick={(event) => scrollToSection(event, "home")}
      >
        NEXORA<span>.</span>
      </a>

      {/* NAVIGATION LINKS */}
      <div
        className={`nav-links ${menuOpen ? "active" : ""}`}
        id="nexora-navigation"
      >
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={
              activeSection === link.id ? "active" : ""
            }
            aria-current={
              activeSection === link.id ? "page" : undefined
            }
            onClick={(event) =>
              scrollToSection(event, link.id)
            }
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* EXPLORE BUTTON */}
      <a
        href="#discover"
        className="nav-cta"
        onClick={(event) =>
          scrollToSection(event, "discover")
        }
      >
        Explore System
        <ArrowUpRight size={17} />
      </a>

      {/* MOBILE MENU BUTTON */}
      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen((previous) => !previous)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="nexora-navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

export default Navbar;
