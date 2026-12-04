import { FEATURED_SYSTEMS } from '../data/portfolioData';

export function ArchitectureGrid() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="section-heading">
        Selected Systems &amp; Projects
      </h2>

      <div className="project-list">
        {FEATURED_SYSTEMS.map((project) => (
          <article key={project.id} className="project-item">
            <div className="project-top">
              <h3 className="project-title">{project.title}</h3>
              <span className="project-meta">{project.context}</span>
            </div>
            <p className="project-desc">{project.description}</p>
            <div className="project-bottom">
              <span className="project-stack">{project.stack}</span>
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  GitHub ↗
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
