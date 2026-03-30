function Contact() {
  return (
    <section id="contact" className="py-5 bg-light contact-section contact-block">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-6">
            <p className="text-uppercase small fw-semibold letter-spacing text-muted mb-2">
              Contact
            </p>
            <h2 className="section-title mb-3">Let's build something useful.</h2>
            <p className="text-muted mb-4">
              Interested in working together or need a frontend developer?
              Reach out and I will reply quickly.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a className="btn btn-primary btn-lg" href="mailto:manas3420004@email.com">
                Email Me
              </a>
              <a
                className="btn btn-outline-dark btn-lg"
                href="https://github.com/manas1137"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="contact-card bg-white rounded-4 shadow-sm p-4 h-100 contact-side">
              <h5 className="fw-semibold mb-3">Details</h5>
              <div className="contact-details mb-4">
                <div className="detail-row">
                  <span className="detail-label">Email</span>
                  <span className="detail-value">manas342004@email.com</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Location</span>
                  <span className="detail-value">India</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Availability</span>
                  <span className="detail-value">Full-time or freelance</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Response</span>
                  <span className="detail-value">Within 24 hours</span>
                </div>
              </div>
              <div className="d-flex flex-wrap gap-2">
                <a
                  className="btn btn-dark btn-sm"
                  href="https://www.linkedin.com/in/manas-kadam-b58359251/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  className="btn btn-outline-dark btn-sm"
                  href="https://github.com/manas1137"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  className="btn btn-outline-dark btn-sm"
                  href="https://x.com/Manas__1137"
                  target="_blank"
                  rel="noreferrer"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
