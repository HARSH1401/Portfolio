import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { ResumeModal } from '../components/ResumeModal';
import { getInitialTheme, getNextTheme } from '../utils/theme';
import {
  CERTIFICATIONS,
  EDUCATION,
  ENGAGEMENTS,
  FEATURED_SYSTEMS,
  IMPACT_METRICS,
  PROFILE,
  SKILL_GROUPS,
} from './portfolioData';

describe('portfolioData & theming', () => {
  it('contains verified identity and contact details from resume', () => {
    expect(PROFILE.name).toBe('Harsh Sahu');
    expect(PROFILE.email).toBe('vickysahu778@gmail.com');
    expect(PROFILE.location).toBe('Bengaluru, India');
    expect(PROFILE.githubUrl).toBe('https://github.com/HARSH1401');
  });

  it('ships the bundled resume PDF in public/', () => {
    const pdfPath = resolve(process.cwd(), 'public', 'Harsh_Sahu_Resume.pdf');
    expect(existsSync(pdfPath)).toBe(true);
  });

  it('includes all engagements, systems, metrics, skills, education, and certifications', () => {
    expect(IMPACT_METRICS.length).toBe(4);
    expect(ENGAGEMENTS.map((e) => e.id)).toEqual(['goldman-sachs', 'gstn', 'thesmartbridge']);
    expect(FEATURED_SYSTEMS.length).toBe(4);
    expect(SKILL_GROUPS.length).toBe(6);
    expect(EDUCATION.score).toBe('8.87 CGPA');
    expect(CERTIFICATIONS.length).toBe(2);
  });

  it('defines matching color tokens for both light and dark themes with no hardcoded overrides', () => {
    const tokensCss = readFileSync(resolve(process.cwd(), 'src', 'styles', 'tokens.css'), 'utf-8');
    const globalCss = readFileSync(resolve(process.cwd(), 'src', 'styles', 'global.css'), 'utf-8');

    const requiredTokens = [
      '--bg-page',
      '--bg-subtle',
      '--header-bg',
      '--modal-backdrop',
      '--text-primary',
      '--text-secondary',
      '--text-muted',
      '--accent',
      '--accent-hover',
      '--btn-primary-bg',
      '--btn-primary-text',
      '--border',
      '--border-strong',
    ];

    const darkSection = tokensCss.split(":root[data-theme='dark']")[1] ?? '';
    for (const token of requiredTokens) {
      expect(tokensCss).toContain(token);
      expect(darkSection).toContain(token);
    }

    expect(globalCss).not.toMatch(/#ffffff|rgba\(255,\s*255,\s*255/i);
  });

  it('toggles cleanly between light and dark themes', () => {
    expect(getInitialTheme()).toBe('light');
    expect(getNextTheme('light')).toBe('dark');
    expect(getNextTheme('dark')).toBe('light');
  });

  it('renders the full application with the theme switch and inline resume actions', () => {
    const html = renderToString(createElement(App));
    expect(html).toContain('Harsh Sahu');
    expect(html).toContain('Switch to dark theme');
    expect(html).toContain('View Resume');
    expect(html).toContain('download="Harsh_Sahu_Resume.pdf"');
    expect(html).not.toContain('Harsh_Sahu_Resume.pdf" target="_blank"');
    expect(html).toContain('Goldman Sachs');
    expect(html).toContain('Goods and Services Tax Network (GSTN)');
    expect(html).toContain('Garbage Classification with Images');

    const closedModalHtml = renderToString(
      createElement(ResumeModal, { isOpen: false, onClose: () => {} })
    );
    expect(closedModalHtml).toBe('');

    const modalHtml = renderToString(
      createElement(ResumeModal, { isOpen: true, onClose: () => {} })
    );
    expect(modalHtml).toContain('role="dialog"');
    expect(modalHtml).toContain('Download PDF');
    expect(modalHtml).toContain('./Harsh_Sahu_Resume.pdf#view=FitH');
  });
});
