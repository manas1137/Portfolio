function Navbar({ scrolled }) {
  return (
    <nav
      className={`navbar navbar-expand-lg sticky-top main-nav ${
        scrolled ? "navbar-light nav-scrolled" : "navbar-dark"
      }`}
    >
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2" href="#top">
          <span className="brand-mark">MK</span>
          <span className="fw-semibold">Manas Kadam</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#projects">Projects</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact">Contact</a>
            </li>
            <li className="nav-item ms-lg-2">
              <a className="btn btn-primary btn-sm" href="#contact">Hire Me</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
