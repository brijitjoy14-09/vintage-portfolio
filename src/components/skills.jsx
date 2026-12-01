
const skillCategories = [
  {
    number: '01',
    category: 'Programming Languages',
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    number: '02',
    category: 'Frontend Development',
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    number: '03',
    category: 'Backend Development',
    skills: ['Spring Boot', 'FastAPI', 'Django', 'REST APIs'],
  },
  {
    number: '04',
    category: 'Databases',
    skills: ['MySQL', 'Database Design'],
  },
  {
    number: '05',
    category: 'Tools & Technologies',
    skills: ['Git', 'GitHub', 'Docker', 'AWS', 'VS Code'],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-label">04 / MY TOOLKIT</div>

      <h2>Tools of my trade.</h2>

      <p className="skills-intro">
        Technologies and tools I'm learning, practising and
        using to bring ideas to life.
      </p>

      <div className="skills-list">
        {skillCategories.map((item) => (
          <div className="skill-row" key={item.number}>
            <span className="skill-number">{item.number}</span>

            <h3>{item.category}</h3>

            <div className="skill-tags">
              {item.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
