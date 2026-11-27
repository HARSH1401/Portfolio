import { ArchitectureGrid } from './components/ArchitectureGrid';
import { CredentialsAndContact } from './components/CredentialsAndContact';
import { ExperienceSection } from './components/ExperienceSection';
import { Navbar } from './components/Navbar';
import { SkillsLedger } from './components/SkillsLedger';
import { TradeLifecycleInspector } from './components/TradeLifecycleInspector';
import { IMPACT_METRICS, PROFILE } from './data/portfolioData';

export function App() {
  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="page-shell">
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="hero-grid">
            <div>
              <div className="hero-eyebrow">{PROFILE.role}</div>
              <h1 id="hero-heading" className="hero-title">
                {PROFILE.headline}
              </h1>
              <p className="hero-summary">{PROFILE.summary}</p>

              <div className="hero-actions">
                <a href="#experience" className="btn-primary">
                  Explore Production Work
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  GitHub (@{PROFILE.githubHandle}) ↗
                </a>
                <a
                  href={PROFILE.resumePdfPath}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  Download Resume
                </a>
              </div>

              <div className="hero-facts" aria-label="At a glance">
                <div>
                  <span className="fact-label">Primary Stack</span>
                  <span className="fact-value">Java · Spring Boot · Kafka</span>
                </div>
                <div>
                  <span className="fact-label">Frontend &amp; Cloud</span>
                  <span className="fact-value">React · Angular · AWS</span>
                </div>
                <div>
                  <span className="fact-label">Domain Depth</span>
                  <span className="fact-value">Synthetic Post-Trade</span>
                </div>
              </div>
            </div>

            <TradeLifecycleInspector />
          </div>
        </section>

        <section className="metrics-section" aria-label="Verified engineering outcomes">
          <div className="metrics-grid">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.label} className="metric-card">
                <div
                  className={`metric-value ${
                    metric.accent === 'signal' ? 'is-signal' : 'is-primary'
                  }`}
                >
                  {metric.value}
                </div>
                <h2 className="metric-label">{metric.label}</h2>
                <p className="metric-context">{metric.context}</p>
              </div>
            ))}
          </div>
        </section>

        <ExperienceSection />
        <ArchitectureGrid />
        <SkillsLedger />
        <CredentialsAndContact />
      </main>
    </div>
  );
}

export default App;
