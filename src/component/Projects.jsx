
function Projects() {
  const projects = [
    {
      title: "Blogging Application",
      description:
        "A full-stack blogging website with REST APIs to create, view, update, and delete blog posts.",
      tech: "Java • Spring Boot • React • MySQL • JPA",
      link: "https://github.com/Abhishek140820/Blogging_Application",
    },
    {
      title: "Weather Application",
      description:
        "A responsive weather app that displays real-time weather using city search and location.",
      tech: "HTML • CSS • JavaScript • OpenWeather API",
      link: "https://abhishek140820.github.io/weather-application/",
    },
    {
      title: "Student Management System",
      description:
        "A Java web application to add, search, update, and delete student records.",
      tech: "Java • Servlets • JDBC • Oracle",
      link: "https://github.com/Abhishek140820",
    },
  ];

  return (
    <section className="section" id="projects">
      <p className="section-label">MY WORK</p>

      <h2>Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech">{project.tech}</div>

            <a href={project.link} target="_blank" rel="noreferrer">
              View Project ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
