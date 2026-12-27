
function Skills() {
  const skills = [
    "Java",
    "OOP",
    "Spring",
    "Spring Boot",
    "Hibernate",
    "Spring Data JPA",
    "REST APIs",
    "MySQL",
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Git & GitHub",
  ];

  return (
    <section className="section" id="skills">
      <p className="section-label">TECHNICAL SKILLS</p>

      <h2>Technologies I Work With</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
