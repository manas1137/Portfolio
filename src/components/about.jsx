function About() {
  const skills = [
    "React",
    "JavaScript",
    "Bootstrap",
    "Node.js",
    "Express",
    "MongoDB",
    "REST APIs",
    "Figma",
    "Postman"
  ];

  return (
    <section id="about" className="py-5 bg-light about-block">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-6">
            <p className="text-uppercase small fw-semibold letter-spacing text-muted mb-2">
              About
            </p>
            <h2 className="section-title mb-3">Design-minded MERN developer.</h2>
            <p className="text-muted">
              I focus on building modern web products with strong UI foundations.
              My work blends clean visual design with reliable engineering to
              deliver fast, accessible, and maintainable experiences.
            </p>
            <div className="row g-3 mt-4">
              <div className="col-sm-6">
                <div className="stat-card p-3 bg-white rounded-4 shadow-sm">
                  <p className="text-uppercase small text-muted mb-1">
                    Focus
                  </p>
                  <h5 className="mb-0">Frontend systems</h5>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="stat-card p-3 bg-white rounded-4 shadow-sm">
                  <p className="text-uppercase small text-muted mb-1">
                    Tools
                  </p>
                  <h5 className="mb-0">React, Git and Bootstrap</h5>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="stat-card p-3 bg-white rounded-4 shadow-sm">
                  <p className="text-uppercase small text-muted mb-1">
                    Strength
                  </p>
                  <h5 className="mb-0">UX and performance</h5>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="stat-card p-3 bg-white rounded-4 shadow-sm">
                  <p className="text-uppercase small text-muted mb-1">
                    Availability
                  </p>
                  <h5 className="mb-0">Open for projects</h5>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="bg-white rounded-4 shadow-sm p-4 h-100">
              <h5 className="fw-semibold mb-3">What I do</h5>
              <ul className="list-unstyled mb-4 what-i-do">
                <li className="mb-2">Responsive product and marketing UI</li>
                <li className="mb-2">Reusable React component systems</li>
                <li className="mb-2">API-driven web applications</li>
                <li className="mb-0">Clean, maintainable UI architecture</li>
              </ul>
              <h6 className="text-uppercase small fw-semibold text-muted mb-2">
                Core skills
              </h6>
              <div className="skills-grid">
                {skills.map((skill) => (
                  <span key={skill} className="badge skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
