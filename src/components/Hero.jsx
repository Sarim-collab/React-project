import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section">

      {/* Background overlay */}
      <div className="hero-overlay"></div>

      {/* Hero content */}
      <div className="hero-content">

        <span className="hero-label">
          PREMIUM AUTOMOTIVE
        </span>

        <h1>
          DRIVE
          <br />
          <span>YOUR DREAM.</span>
        </h1>

        <p>
          Discover premium cars built for performance,
          luxury and unforgettable experiences.
        </p>

        <div className="hero-actions">

          <button
            className="hero-primary-btn"
            onClick={() => {
              document
                .getElementById("cars")
                ?.scrollIntoView({
                  behavior: "smooth",
                });
            }}
          >
            Explore Cars
            <span>→</span>
          </button>

          <button
            className="hero-secondary-btn"
            onClick={() => {
              document
                .getElementById("about")
                ?.scrollIntoView({
                  behavior: "smooth",
                });
            }}
          >
            Learn More
          </button>

        </div>

      </div>

      {/* Right side car information */}
      <div className="hero-info">

        <span>FEATURED VEHICLE</span>

        <h3>BMW M4</h3>

        <p>Competition</p>

        <div className="hero-line"></div>

        <div className="hero-specs">

          <div>
            <strong>503</strong>
            <small>HP</small>
          </div>

          <div>
            <strong>3.0L</strong>
            <small>ENGINE</small>
          </div>

          <div>
            <strong>3.8s</strong>
            <small>0-60 MPH</small>
          </div>

        </div>

      </div>

      {/* Bottom scroll indicator */}
      <div className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  );
}

export default Hero;