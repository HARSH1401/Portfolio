import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from '../App';
import {
  CERTIFICATIONS,
  EDUCATION,
  ENGAGEMENTS,
  FEATURED_SYSTEMS,
  IMPACT_METRICS,
  LIFECYCLE_STAGES,
  PROFILE,
  SKILL_GROUPS,
} from './portfolioData';

describe('portfolioData', () => {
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

  it('orders post-trade lifecycle stages sequentially from 01 to 04', () => {
    expect(LIFECYCLE_STAGES.map((stage) => stage.step)).toEqual(['01', '02', '03', '04']);
  });

  it('includes all engagements, systems, metrics, skills, education, and certifications', () => {
    expect(IMPACT_METRICS.length).toBe(4);
    expect(ENGAGEMENTS.map((e) => e.id)).toEqual(['goldman-sachs', 'gstn', 'thesmartbridge']);
    expect(FEATURED_SYSTEMS.length).toBe(4);
    expect(SKILL_GROUPS.length).toBe(6);
    expect(EDUCATION.score).toBe('8.87 CGPA');
    expect(CERTIFICATIONS.length).toBe(2);
  });

  it('renders the full application cleanly without runtime errors', () => {
    const html = renderToString(createElement(App));
    expect(html).toContain('Harsh Sahu');
    expect(html).toContain('Post-Trade Lifecycle Inspector');
    expect(html).toContain('Goldman Sachs');
    expect(html).toContain('Goods and Services Tax Network (GSTN)');
    expect(html).toContain('Garbage Classification with Images');
  });
});
