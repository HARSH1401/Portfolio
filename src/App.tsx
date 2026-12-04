import { useEffect, useState } from 'react';
import { ArchitectureGrid } from './components/ArchitectureGrid';
import { CredentialsAndContact } from './components/CredentialsAndContact';
import { ExperienceSection } from './components/ExperienceSection';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { SkillsLedger } from './components/SkillsLedger';
import { IMPACT_METRICS, PROFILE } from './data/portfolioData';
import { applyTheme, getInitialTheme, getNextTheme, type Theme } from './utils/theme';

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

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

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
      />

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
            <button
              type="button"
              className="link-primary"
              onClick={() => setIsResumeOpen(true)}
            >
              View Resume
            </button>
            <a
              href={PROFILE.resumePdfPath}
              download="Harsh_Sahu_Resume.pdf"
              className="link-quiet"
            >
              Download PDF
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
        <CredentialsAndContact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}

export default App;
