# Harsh Sahu — Software Engineer Portfolio

Personal engineering portfolio for **Harsh Sahu** (Bengaluru, India), built with React, TypeScript, and Vite and grounded directly in production experience across post-trade financial infrastructure (Goldman Sachs), high-volume public tax microservices (GSTN), cloud batch migrations, and AI-assisted tooling.

## Highlights

- **Interactive Post-Trade Lifecycle Inspector**: Walks through trade capture (`Coloma` Contract Lot Matcher), SOD/EOD cloud batch positions, reconciliation & AI-assisted root cause analysis, and operational P&L check-out telemetry.
- **Engagement Switcher**: Detailed production experience and verified outcomes across **Goldman Sachs**, **Goods and Services Tax Network (GSTN)**, and **theSmartBridge**.
- **Architecture & Project Showcase**: Highlights key systems built plus a direct repository link to [Garbage-Classification](https://github.com/HARSH1401/Garbage-Classification).
- **Bundled Resume PDF**: Includes a direct download link for `Harsh_Sahu_Resume.pdf`.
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

All profile details, engagements, skills, and links are centralized in [`src/data/portfolioData.ts`](src/data/portfolioData.ts). You can optionally add `linkedinUrl` and `leetcodeUrl` inside `PROFILE` to display those profile links in the contact section.
