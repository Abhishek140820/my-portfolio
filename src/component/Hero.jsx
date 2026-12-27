
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Abhishek Kumar</span>
        </h1>

        <h2>Java Backend Developer</h2>

        <p className="intro">
          A passionate Computer Science graduate who loves building
          web applications using Java, Spring Boot, and MySQL.
          I enjoy learning new technologies and solving problems
          through clean and efficient code.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View Projects
          </a>

          <a href="#contact" className="btn secondary">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-card">
        <div className="avatar">AK</div>
        <h3>Abhishek Kumar</h3>
        <p>Java Developer | Fresher</p>
        <div className="card-line"></div>
        <p>Java • Spring Boot • MySQL</p>
      </div>
    </section>
  );
}

export default Hero;
