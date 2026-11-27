import { FEATURED_SYSTEMS } from '../data/portfolioData';

export function ArchitectureGrid() {
  return (
    <section id="systems" className="content-section" aria-labelledby="systems-heading">
      <div className="section-header">
        <div>
          <p className="section-eyebrow">Key Systems &amp; Projects</p>
          <h2 id="systems-heading" className="section-title">
            Selected Production Work &amp; Builds
          </h2>
        </div>
        <p className="section-note">
          Initiatives spanning synthetic trade capture, operations telemetry, Kafka-backed batch
          pipelines, and applied computer vision.
        </p>
      </div>

      <div className="systems-grid">
        {FEATURED_SYSTEMS.map((sys) => (
          <article key={sys.id} className="system-card">
            <div>
              <span className="system-tag">{sys.tag}</span>
              <h3 className="system-title">{sys.title}</h3>
              <p className="system-org">{sys.organization}</p>

              <dl className="system-dl">
                <div className="system-dl-row">
                  <dt>Problem</dt>
                  <dd>{sys.problem}</dd>
                </div>
                <div className="system-dl-row">
                  <dt>Architecture</dt>
                  <dd>{sys.architecture}</dd>
                </div>
                <div className="system-dl-row">
                  <dt>Outcome</dt>
                  <dd className="is-impact">{sys.impact}</dd>
                </div>
              </dl>
            </div>

            <div className="system-footer">
              <div className="skill-items">
                {sys.stack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
              {sys.repoUrl ? (
                <a
                  href={sys.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="system-repo-link"
                >
                  View Repository on GitHub ↗
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
