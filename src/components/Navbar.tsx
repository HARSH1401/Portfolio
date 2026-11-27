import { PROFILE } from '../data/portfolioData';

export function Navbar() {
  return (
    <header className="site-header">
      <div className="page-shell header-inner">
        <a href="#top" className="brand-mark" aria-label={`${PROFILE.name} home`}>
          <span className="brand-badge" aria-hidden="true">
            {PROFILE.monogram}
          </span>
          <span className="brand-meta">
            <span className="brand-name">{PROFILE.name}</span>
            <span className="brand-location">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#experience" className="nav-link">
            Experience
          </a>
          <a href="#systems" className="nav-link">
            Systems
          </a>
          <a href="#skills" className="nav-link">
            Stack
          </a>
          <a href="#credentials" className="nav-link">
            Credentials
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>

        <a
          href={PROFILE.resumePdfPath}
          target="_blank"
          rel="noreferrer"
          className="nav-cta"
        >
          Resume PDF
        </a>
      </div>
    </header>
  );
}
