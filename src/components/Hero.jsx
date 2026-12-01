
function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-main">
        <div className="hero-content">
          <p className="hero-eyebrow">
            COMPUTER ENGINEERING · DEVELOPER
          </p>

          <h1>
            Hello, I'm
            <br />
            <span>Brijit Joy Caroline A.</span>
          </h1>

          <p className="hero-description">
            I enjoy building software solutions, exploring emerging technologies,
            and strengthening my problem-solving skills through hands-on projects.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my work ↗
            </a>
            <a href="#contact" className="secondary-button">
              Get in touch
            </a>
            <a  href="/resume.pdf" download="Brijit_Joy_Caroline_Resume.pdf" className="secondary-button">
              Download Resume ↓
            </a>
          </div>
        </div>

        <div className="profile-frame">
          <img
            src="/images/hobbies/my-profile-up.jpeg"
            alt="Pixel art profile portrait"
            className="profile-picture"
          />
        </div>
      </div>

      <div className="hero-note">
        <span>EST. 2026</span>
        <span>CURIOUS BY NATURE. ALWAYS LEARNING.</span>
      </div>
    </section>
  );
}

export default Hero;
