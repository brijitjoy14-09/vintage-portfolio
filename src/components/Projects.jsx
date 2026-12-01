
const projects = [
   {
    number: '01',
    category: 'AI SOFTWARE ENGINEERING',
    title: 'AI-Assisted SDLC',
    description:
      'A unified platform that uses AI to support software planning, design and development workflows.',
    technologies: ['React', 'FastAPI', 'Python', 'Gemini API'],
    visual: 'visual-two',
    link: 'https://github.com/brijitjoy14-09/AI_SDLC',
    linkText: 'View repository ↗',
  },

  {
    number: '02',
    category: 'JAVA / BACKEND DEVELOPMENT',
    title: 'Smart Task Scheduler',
    description:
      'A task management application that prioritizes tasks using deadlines, duration and priority levels.',
    technologies: ['Java', 'Spring Boot', 'MySQL'],
    visual: 'visual-three',
    link: 'https://github.com/brijitjoy14-09/smart-task-scheduler',
    linkText: 'View repository ↗',
  },
  {
    number: '03',
    category: 'FINTECH / AI',
    title: 'FeeLeak',
    description:
      'A payment reconciliation platform designed to identify discrepancies across payments, orders, refunds, fees and settlements.',
    technologies: ['React', 'FastAPI', 'Python', 'AI'],
    visual: 'visual-one',
    link: 'https://github.com/brijitjoy14-09/FeeLeak',
    linkText: 'Project repository ↗',
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-label">02 / SELECTED WORKS</div>

      <div className="projects-heading">
        <h2>Things I've been building.</h2>
        <p>
          A collection of projects, experiments and ideas
          brought to life through code.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className={`project-visual ${project.visual}`}>
              <span className="project-number">{project.number}</span>

              <div className="project-visual-title">
                {project.title}
              </div>

              <span className="project-visual-caption">
                {project.category}
              </span>
            </div>

            <div className="project-details">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                href={project.link}
                target={project.link === '#' ? undefined : '_blank'}
                rel="noreferrer"
                className="project-link"
              >
                {project.linkText}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
