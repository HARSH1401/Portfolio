import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsLedger() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="section-heading">
        Technical Stack
      </h2>

      <div className="skills-list">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="skill-row">
            <div className="skill-label">{group.category}</div>
            <div className="skill-values">{group.items}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
