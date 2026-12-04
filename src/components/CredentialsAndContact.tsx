import { useState } from 'react';
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/portfolioData';

interface CredentialsAndContactProps {
  onOpenResume: () => void;
}

export function CredentialsAndContact({ onOpenResume }: CredentialsAndContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains active.
    }
  };

  return (
    <>
      <section className="section" aria-labelledby="credentials-heading">
        <h2 id="credentials-heading" className="section-heading">
          Education &amp; Certifications
        </h2>

        <div className="credentials-list">
          <div className="credential-row">
            <span className="credential-label">{EDUCATION.period}</span>
            <div>
              <h3 className="credential-title">
                {EDUCATION.institution}, {EDUCATION.location}
              </h3>
              <p className="credential-detail">
                {EDUCATION.degree} · {EDUCATION.score}
              </p>
            </div>
          </div>

          <div className="credential-row">
            <span className="credential-label">Certifications</span>
            <div className="credential-detail">{CERTIFICATIONS.join(' · ')}</div>
          </div>
        </div>
      </section>

      <footer id="contact" className="footer-section">
        <h2 className="section-heading">Contact</h2>
        <p className="footer-note">
          Based in {PROFILE.location}. Open to conversations around Java/Spring Boot backend
          systems, post-trade infrastructure, and distributed microservices.
        </p>

        <div className="contact-links">
          <a href={`mailto:${PROFILE.email}`} className="link-quiet">
            {PROFILE.email}
          </a>
          <button type="button" className="copy-inline" onClick={handleCopyEmail}>
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="link-quiet">
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="link-quiet"
          >
            GitHub ↗
          </a>
          <button type="button" className="link-quiet link-btn" onClick={onOpenResume}>
            View Resume
          </button>
          <a
            href={PROFILE.resumePdfPath}
            download="Harsh_Sahu_Resume.pdf"
            className="link-quiet"
          >
            Download PDF
          </a>
          {PROFILE.linkedinUrl ? (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="link-quiet"
            >
              LinkedIn ↗
            </a>
          ) : null}
          {PROFILE.leetcodeUrl ? (
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              className="link-quiet"
            >
              LeetCode ↗
            </a>
          ) : null}
        </div>

        <p className="footer-meta">
          {PROFILE.name} · {PROFILE.location}
        </p>
      </footer>
    </>
  );
}
