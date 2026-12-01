# Desert Bloom Family Health — Patient Portal

> **Disclaimer:** Fictional patient. For educational use only. Not real medical data.

A self-contained, front-end clinical patient portal built with React, TypeScript, Vite, and Tailwind CSS for educational case analysis. Students review a longitudinal patient chart, request diagnostic laboratory and imaging studies with written clinical justifications, submit a final assessment, and export a printable Case Log PDF.

No backend server, database, user accounts, or external API keys are required.

---

## Features

- **Relative Clinical Timeline:** All visit dates, vital sign records, routine laboratory panels, and patient–provider messages calculate dynamically relative to the current date.
- **Patient Profile & Visits:** Demographics, fictional contact and insurance details, medical/social/family history, active medications, allergies, and an appointment timeline without provider visit notes.
- **Vital Signs & Accessible Trend Graphs:** Flowsheet table plus interactive, keyboard-accessible SVG trend charts for weight/BMI, heart rate, blood pressure, and temperature with a text summary toggle.
- **Laboratory Results & Trends:** Routine panels grouped by collection date with color-blind-safe `H`/`L` flags, search/filtering, and longitudinal analyte trend views.
- **Diagnostic Ordering ("Request a Lab"):** Neutral, searchable catalog of 80 real clinical tests and imaging studies across 8 categories, duplicate-order protection, a 15-word minimum justification requirement, and a 5–10 second laboratory processing delay.
- **Patient–Provider Messages & Reports:** Multi-month correspondence inbox with brief, non-leading clinic replies, plus resting 12-lead ECG and requested imaging reports.
- **Final Assessment & Printable Case Log:** Locks additional lab ordering upon submission and exports a clean, timestamp-free Case Log via the browser's print dialog (`Save as PDF`).
- **Browser Persistence:** All progress saves automatically in `localStorage`, with a confirmation-guarded **Reset case** control.

---

## Local Development

### Prerequisites

- Node.js `>= 20` (tested on Node 22)
- npm

### Setup & Commands

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

Additional scripts:

```bash
npm run lint     # TypeScript type-check (tsc --noEmit)
npm run build    # Production bundle output to dist/
npm run preview  # Preview the production build locally
```

---

## Customizing or Swapping the Case

All patient case content—demographics, history, vitals, routine lab results, diagnostic reports, message threads, and the full 80-test orderable catalog—is centralized in a single file:

```text
src/data/caseData.ts
```

Instructors can edit or replace the exported data structures in `src/data/caseData.ts` without modifying any UI components.

---

## Publishing on GitHub & Hosting with GitHub Pages

This repository includes two GitHub Actions workflows in `.github/workflows/`:

1. **`ci.yml`** — Automatically runs `npm install`, `npm run lint`, and `npm run build` on pushes and pull requests to `main` or `master`.
2. **`deploy-pages.yml`** — Builds the static bundle with the repository's base path and deploys it to GitHub Pages on pushes to `main` (or manually via **Actions → Deploy to GitHub Pages → Run workflow**).

### Enabling GitHub Pages

1. Push this repository to GitHub (on the `main` branch).
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push a commit to `main` or trigger **Deploy to GitHub Pages** manually from the **Actions** tab. Your live portal URL will appear in the workflow summary and under **Settings → Pages**.

---

## License

Licensed under the [Apache License 2.0](LICENSE).
