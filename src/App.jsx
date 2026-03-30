import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Projects from "./components/projects";
import Contact from "./components/contact";
import Footer from "./components/footer";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="app">
      {isLoading ? (
        <div className="loader-screen" role="status" aria-live="polite">
          <div className="loader-card">
            <div className="spinner" aria-hidden="true"></div>
            <p className="loader-text">Loading portfolio...</p>
          </div>
        </div>
      ) : (
        <>
          <Navbar scrolled={navScrolled} />
          <main className="page-enter">
            <Hero />
            <About />
            <Projects />
            <Contact />
            <Footer />
          </main>
        </>
      )}
    </div>
  );
}

export default App;
