import { ENGAGEMENTS } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="section-heading">
        Experience
      </h2>

      <div className="timeline">
        {ENGAGEMENTS.map((item) => (
          <article key={item.id} className="role-item">
            <div className="role-period">{item.period}</div>
            <div>
              <h3 className="role-title">{item.title}</h3>
              <p className="role-org">{item.organization}</p>
              <ul className="role-bullets">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p className="role-stack">{item.stack}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
