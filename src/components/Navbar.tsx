import { PROFILE } from '../data/portfolioData';

export function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-name">
          {PROFILE.name}
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#experience" className="nav-link">
            Experience
          </a>
          <a href="#projects" className="nav-link">
            Projects
          </a>
          <a href="#skills" className="nav-link">
            Skills
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>

        <a
          href={PROFILE.resumePdfPath}
          target="_blank"
          rel="noreferrer"
          className="nav-resume"
        >
          Resume ↗
        </a>
      </div>
    </header>
  );
}
