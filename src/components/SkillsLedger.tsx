import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsLedger() {
  return (
    <section id="skills" className="content-section" aria-labelledby="skills-heading">
      <div className="section-header">
        <div>
          <p className="section-eyebrow">Technical Capabilities</p>
          <h2 id="skills-heading" className="section-title">
            Engineering Stack &amp; Domain Matrix
          </h2>
        </div>
        <p className="section-note">
          Core languages, distributed backend frameworks, modern frontend tooling, cloud CI/CD, and
          post-trade domain mastery.
        </p>
      </div>

      <div className="skills-grid">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="skill-card">
            <h3 className="skill-category">{group.category}</h3>
            <div className="skill-items">
              {group.items.map((item) => (
                <span key={item} className="tech-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
