function Hero() {
  return (
    <section id="top" className="hero-section text-white">
      <div className="container py-5 py-lg-6">
        <div className="row align-items-center g-4 justify-content-center">
          <div className="col-lg-8 text-lg-center">
            <p className="text-uppercase small fw-semibold letter-spacing mb-3">
              Frontend Developer and UI Designer
            </p>
            <h1 className="display-4 fw-bold mb-3">
              I build clean, fast interfaces that help products grow.
            </h1>
            <p className="lead text-white-50 mb-4">
              MERN-focused developer crafting modern web experiences with React,
              thoughtful UX, and reliable performance.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center">
              <a href="#projects" className="btn btn-primary btn-lg">
                View Projects
              </a>
              <a href="#contact" className="btn btn-outline-light btn-lg">
                Let's Talk
              </a>
            </div>
            <div className="d-flex flex-wrap gap-2 mt-4 justify-content-center">
              <span className="badge text-bg-light text-dark">React</span>
              <span className="badge text-bg-light text-dark">Node.js</span>
              <span className="badge text-bg-light text-dark">Express.js</span>
              <span className="badge text-bg-light text-dark">MongoDB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
