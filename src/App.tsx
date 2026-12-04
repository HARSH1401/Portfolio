import { useEffect, useState } from 'react';
import { ArchitectureGrid } from './components/ArchitectureGrid';
import { CredentialsAndContact } from './components/CredentialsAndContact';
import { ExperienceSection } from './components/ExperienceSection';
import { Navbar } from './components/Navbar';
import { SkillsLedger } from './components/SkillsLedger';
import { IMPACT_METRICS, PROFILE } from './data/portfolioData';
import { applyTheme, getInitialTheme, getNextTheme, type Theme } from './utils/theme';

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => getNextTheme(prev));
  };

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content" className="container">
        <section className="hero" aria-labelledby="hero-heading">
          <p className="hero-kicker">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <h1 id="hero-heading" className="hero-title">
            {PROFILE.headline}
          </h1>
          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-links">
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noreferrer"
              className="link-primary"
            >
              Resume PDF ↗
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-quiet"
            >
              github.com/{PROFILE.githubHandle} ↗
            </a>
            <a href={`mailto:${PROFILE.email}`} className="link-quiet">
              {PROFILE.email}
            </a>
          </div>
        </section>

        <section className="metrics-strip" aria-label="Key outcomes">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label}>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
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
