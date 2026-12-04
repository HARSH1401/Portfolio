# Harsh Sahu — Software Engineer Portfolio

Minimal personal portfolio for **Harsh Sahu** (Bengaluru, India), built with React, TypeScript, and Vite and grounded in production experience across post-trade financial systems (Goldman Sachs), high-volume public tax microservices (GSTN), cloud batch migrations, and applied ML.

## Structure

- **Overview & Key Outcomes**: Concise engineering summary, resume PDF, GitHub, email, and verified production metrics.
- **Experience**: Single-column timeline covering **Goldman Sachs**, **Goods and Services Tax Network (GSTN)**, and **theSmartBridge**.
- **Selected Systems & Projects**: Key systems built, including a link to [Garbage-Classification](https://github.com/HARSH1401/Garbage-Classification).
- **Technical Stack & Credentials**: Structured skill ledger, B.Tech CSE (8.87 CGPA), Infosys certifications, and contact links.
- **GitHub Pages Ready**: Configured with `base: './'` and `.github/workflows/deploy.yml` for automatic deployment on push to `main`.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run typecheck
npm test
npm run build
```

## Customizing Links

All profile details, experience, projects, skills, and links are centralized in [`src/data/portfolioData.ts`](src/data/portfolioData.ts). You can optionally add `linkedinUrl` and `leetcodeUrl` inside `PROFILE` to display those links in the contact section.
