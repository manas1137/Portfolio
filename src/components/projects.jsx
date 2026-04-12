function Projects() {
  const projects = [
   {
  name: "MERN Authentication System (Login & Registration)",
  desc: "Full-stack MERN app that allows users to register and log in using REST APIs with MongoDB database integration.",
  stack: ["React", "Node.js", "Express", "MongoDB"],
  highlights: [
    "User registration and login system",
    "REST API built with Express",
    "MongoDB database with Mongoose"
  ],
  repo: "https://github.com/manas1137/mern-login-reg",
},
{
  name: "MERN E-Commerce Platform",
  desc: "A full-stack MERN e-commerce application where users can browse products, add items to cart, and manage orders with an integrated admin dashboard.",
  stack: ["React", "Node.js", "Express", "MongoDB"],
  highlights: [
    "User authentication system (login & registration)",
    "Product browsing and shopping cart functionality",
    "Admin dashboard for managing products",
    "RESTful APIs built with Express",
    "MongoDB database using Mongoose"
  ],
  repo: "https://github.com/manas1137/ecommerce-project"
}
    
    
  ];

  return (
    <section id="projects" className="py-5 projects-block">
      <div className="container">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
          <div>
            <p className="text-uppercase small fw-semibold letter-spacing text-muted mb-2">
              Projects
            </p>
            <h2 className="section-title mb-0">Selected work</h2>
          </div>
          <a className="btn btn-outline-dark" href="https://github.com/manas1137?tab=repositories" target="_blank" rel="noreferrer">
            View GitHub
          </a>
        </div>
        <div className="row g-4">
          {projects.map((project) => (
            <div key={project.name} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 project-card">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-semibold">{project.name}</h5>
                  <p className="card-text text-muted">{project.desc}</p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {project.stack.map((item) => (
                      <span key={item} className="badge text-bg-light text-dark border">
                        {item}
                      </span>
                    ))}
                  </div>
                  <ul className="list-unstyled text-muted small mb-4">
                    {project.highlights.map((item) => (
                      <li key={item} className="mb-1">{item}</li>
                    ))}
                  </ul>
                  <div className="mt-auto d-flex flex-wrap gap-2">
                    <a
                      className="btn btn-dark btn-sm"
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source Code
                    </a>
                    
                     
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
