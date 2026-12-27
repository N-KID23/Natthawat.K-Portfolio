# Natthawat Kudnok — Portfolio

Static bilingual (TH / EN) portfolio built with **Vite + React + Tailwind CSS**, ready to deploy on **GitHub Pages**.

## Features
- Thai / English toggle (`TH` / `EN`)
- Interactive **Simulated Sample Data** dashboard (`recharts`) for `% Yield`, `OEE`, `Downtime`, and `Machine Status`
- Filterable projects across **Full-Stack & DB**, **IT Network & Security**, and **IIoT & AI**
- Detail modal with **System Architecture Diagrams** (no confidential plant data)
- Technical skills, work experience, education, and copy-email contact section

## Local Development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to GitHub Pages
1. Create a new repository on GitHub (e.g. `portfolio`).
2. Push this folder to branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will build and deploy automatically.

## Updating Content
Edit `src/data/portfolio.js` to update project descriptions, add real metrics, or swap in screenshots later.
