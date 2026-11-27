import { useState } from 'react';
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/portfolioData';

export function CredentialsAndContact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; direct links still work.
    }
  };

  return (
    <>
      <section id="credentials" className="content-section" aria-labelledby="credentials-heading">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Foundation</p>
            <h2 id="credentials-heading" className="section-title">
              Education &amp; Certifications
            </h2>
          </div>
        </div>

        <div className="credentials-grid">
          <div className="credential-card">
            <p className="credential-kicker">Education</p>
            <h3 className="edu-school">{EDUCATION.institution}</h3>
            <p className="edu-degree">
              {EDUCATION.degree} · {EDUCATION.location}
            </p>
            <div className="edu-badges">
              <span className="edu-badge">{EDUCATION.score}</span>
              <span className="edu-period">{EDUCATION.period}</span>
            </div>
          </div>

          <div className="credential-card">
            <p className="credential-kicker">Certifications</p>
            <ul className="cert-list">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title} className="cert-item">
                  <span className="cert-title">{cert.title}</span>
                  <span className="cert-issuer">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer id="contact" className="contact-section">
        <div className="contact-banner">
          <div>
            <p className="inspector-kicker">Get In Touch</p>
            <h2 className="contact-title">Let’s build resilient systems together.</h2>
            <p className="contact-copy">
              Based in {PROFILE.location}. Open to conversations around Java/Spring Boot backend
              architecture, post-trade engineering, distributed microservices, and full-stack
              operational platforms.
            </p>
          </div>

          <div className="contact-methods">
            <div className="contact-row">
              <div>
                <span className="contact-label">Email</span>
                <a href={`mailto:${PROFILE.email}`} className="contact-link">
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(PROFILE.email, 'email')}
              >
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="contact-row">
              <div>
                <span className="contact-label">Phone</span>
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-link">
                  {PROFILE.phone}
                </a>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
              >
                {copiedField === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="contact-row">
              <div>
                <span className="contact-label">GitHub</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link"
                >
                  github.com/{PROFILE.githubHandle} ↗
                </a>
              </div>
              <a
                href={PROFILE.resumePdfPath}
                target="_blank"
                rel="noreferrer"
                className="copy-btn"
              >
                Resume PDF
              </a>
            </div>

            {PROFILE.linkedinUrl ? (
              <div className="contact-row">
                <div>
                  <span className="contact-label">LinkedIn</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link"
                  >
                    LinkedIn Profile ↗
                  </a>
                </div>
              </div>
            ) : null}

            {PROFILE.leetcodeUrl ? (
              <div className="contact-row">
                <div>
                  <span className="contact-label">LeetCode</span>
                  <a
                    href={PROFILE.leetcodeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link"
                  >
                    LeetCode Profile ↗
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="site-footer-bar">
          <span>
            {PROFILE.name} · {PROFILE.location}
          </span>
          <span>Built with React, TypeScript &amp; Vite</span>
        </div>
      </footer>
    </>
  );
}
