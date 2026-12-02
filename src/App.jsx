
import { useState, useEffect, lazy, Suspense } from "react";

import IntroScreen from "./components/IntroScreen";
import Navbar from "./components/Navbar";
import PersistentReactor from "./components/PersistentReactor";
import TextAnimations from "./components/TextAnimations";

import "./App.css";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Discover = lazy(() => import("./pages/Discover"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));

function PageLoader() {
  return (
    <div className="page-loader">
      <div className="loader-ring"></div>
      <p>INITIALIZING NEXORA...</p>
    </div>
  );
}

function MainExperience() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="nexora-main">
      <PersistentReactor />
      <Navbar />

      <main className="page-content">
        <Suspense fallback={<PageLoader />}>
          <Home />
          <About />
          <Services />
          <Discover />
          <Projects />
          <Contact />

          <TextAnimations />
        </Suspense>
      </main>
    </div>
  );
}

function App() {
  const [entered, setEntered] = useState(false);

  return (
    <div className="nexora-app">
      {!entered ? (
        <IntroScreen onEnter={() => setEntered(true)} />
      ) : (
        <MainExperience />
      )}
    </div>
  );
}

export default App;
