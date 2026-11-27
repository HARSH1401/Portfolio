import { useRef, useState } from 'react';
import { ENGAGEMENTS } from '../data/portfolioData';
import { getNextTabIndex } from '../utils/tabNavigation';

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(ENGAGEMENTS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = ENGAGEMENTS.find((item) => item.id === selectedId) ?? ENGAGEMENTS[0];

  return (
    <section id="experience" className="content-section" aria-labelledby="experience-heading">
      <div className="section-header">
        <div>
          <p className="section-eyebrow">Production Experience</p>
          <h2 id="experience-heading" className="section-title">
            Client Engagements &amp; Engineering Ownership
          </h2>
        </div>
        <p className="section-note">
          4+ years at Infosys across institutional post-trade infrastructure for Goldman Sachs and
          large-scale public tax microservices for GSTN, preceded by ML internship work at
          theSmartBridge.
        </p>
      </div>

      <div className="engagement-tabs" role="tablist" aria-label="Work engagements">
        {ENGAGEMENTS.map((item, idx) => {
          const isSelected = item.id === current.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              className="engagement-tab"
              onClick={() => setSelectedId(item.id)}
              onKeyDown={(event) => {
                const next = getNextTabIndex(event, idx, ENGAGEMENTS.length);
                if (next !== null) {
                  setSelectedId(ENGAGEMENTS[next].id);
                  tabRefs.current[next]?.focus();
                }
              }}
            >
              <span>{item.clientOrOrg}</span>
              <span className="tab-period">{item.period}</span>
            </button>
          );
        })}
      </div>

      <article
        id={`panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        className="engagement-panel"
      >
        <div className="engagement-top">
          <div>
            <h3 className="engagement-client">{current.clientOrOrg}</h3>
            <p className="engagement-role">
              {current.company} · {current.role} — {current.focus}
            </p>
          </div>
          <div className="engagement-meta">
            <div>{current.period}</div>
            <div>{current.location}</div>
          </div>
        </div>

        <div className="engagement-body">
          <ul className="highlight-list">
            {current.highlights.map((point) => (
              <li key={point} className="highlight-item">
                {point}
              </li>
            ))}
          </ul>

          <div className="outcomes-box">
            <span className="outcomes-heading">Measured Impact</span>
            {current.outcomes.map((outcome) => (
              <div key={outcome.detail} className="outcome-row">
                <span className="outcome-metric">{outcome.metric}</span>
                <span className="outcome-detail">{outcome.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chip-row" aria-label="Engagement tech stack">
          {current.stack.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
}
