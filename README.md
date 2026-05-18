# EMI Compliance Practitioner

A 12-week self-study programme for becoming a UK Electronic Money Institution (EMI) compliance practitioner. Built as a static web app — no build tools, no frameworks, no backend. Just open and learn.

Designed for visual learners. Every module starts with a diagram before any regulation. Progress is saved automatically in your browser via `localStorage`.

## What's in it — all 13 modules built out in full

- **Module 00 — How money actually moves**. UK payment rails, clearing vs settlement, card flows, international remittance, nostro/vostro, EMIs in the architecture.
- **Week 01 — What is e-money?** Legal definition under EMRs 2011, the regulatory framework, the five UK supervisors.
- **Week 02 — EMI · PI · Bank.** What an EMI can and cannot do. Authorised vs Small EMI. The Monzo→bank case.
- **Week 03 — Getting authorised.** Capital, own funds Methods A/B/C/D, fit & proper, the Käärmann case, the application pathway.
- **Week 04 — Safeguarding · CASS 15.** The new PS25/12 regime live since 7 May 2026. Daily reconciliation, monthly returns, annual audit, resolution packs. The Ipagoo case.
- **Week 05 — Financial crime · AML.** MLRs 2017, JMLSG, CDD/EDD, PEPs, SARs, sanctions. The Nationwide £44m fine.
- **Week 06 — Consumer Duty.** PRIN 12, four outcomes, vulnerability, board governance, fair value assessment.
- **Week 07 — Complaints · APP fraud.** DISP, FOS, the FSCS gap for EMIs, the PSR APP fraud rules (live since October 2024).
- **Week 08 — Operational resilience.** SYSC 15A, IBSs, impact tolerances, outsourcing, PSRs reg 99 incident reporting.
- **Week 09 — Prudential reporting.** REP017, the new monthly safeguarding return, DISP returns, SUP 15.
- **Week 10 — FCA supervision.** Supervision-led model, VREQs/OIREQs, Section 166 skilled persons, Dear CEO letters, the BlueCrest case.
- **Week 11 — Agents · cross-border.** Principal-agent oversight, distributors, post-Brexit EEA structural solutions.
- **Week 12 — Capstone · Intuit Ltd.** Full synthesis, 10-section compliance review template, 30-question final mastery test.

Each module follows the same five-step recipe: **Visual → Read → Case → Apply (Intuit Ltd) → Test (quiz)**. About 6–10 hours of work per module; some 5–7, some 8–10.

## Audio narration — on by default

Every module has a small "Listen" player at the top. Click Play and your browser's built-in speech engine (Web Speech API) will read the module aloud. Click Pause/Resume or Stop at any time.

- Works in Chrome, Edge, Safari, and most mobile browsers (best in Chrome/Edge on desktop, Safari on Mac/iOS).
- Works offline once the page is loaded.
- Picks a UK English voice if your system has one (e.g. macOS "Daniel" or "Kate", Windows "Hazel"). Falls back to US English.
- Free — no external services, no API keys, no per-character costs.

The voice quality depends on your operating system. Modern macOS, iOS and recent Chrome on Windows have very good built-in voices. Older Firefox can sound robotic; if you want a better experience there, switch browsers.

If you later want professionally narrated audio, you can drop MP3 files into `assets/audio/` and modify `js/progress.js` to play them instead. The structure supports this without other changes.

## Built around the May 2026 UK regulatory landscape

- **FCA Policy Statement PS25/12 / CASS 15** — the new safeguarding regime, live since 7 May 2026
- **Consumer Duty (PRIN 12)** as the FCA's central retail conduct standard
- **APP fraud reimbursement rules** (in force since 7 October 2024)
- **Operational resilience mature state** since 31 March 2025
- **The FCA's supervision-led model** documented in Enforcement Watch (January 2026)
- **The BlueCrest s.55L precedent** confirming the FCA's redress-via-supervision powers
- **The post-Brexit cross-border position**

## How to use it

1. Open `index.html` in any browser to see the full roadmap.
2. Click any module card to enter that module.
3. Each module follows the same five-step recipe.
4. End each module by clicking "Mark module complete". Progress is saved locally.
5. Work in order. Each phase builds on the previous one.

## Deploying to GitHub Pages

This site is plain static HTML/CSS/JS with no build step. Deployment is three steps.

### Option A — via the GitHub web UI (no command line)

1. **Create a new repository** on GitHub. Name it anything (e.g. `emi-training`).
2. **Upload the files**: click "Add file" → "Upload files" → drag the entire contents of this folder in.
3. **Enable Pages**: in the repo, go to *Settings → Pages*. Under "Build and deployment", choose:
   - Source: *Deploy from a branch*
   - Branch: *main*, folder: */ (root)*
   - Click *Save*.
4. Wait a minute. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

### Option B — via the command line

```bash
# In this folder
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Then enable Pages in *Settings → Pages* as in Option A.

### Making it private

To keep it private but still host on GitHub Pages you need a paid GitHub plan (Pro, Team, or Enterprise) that allows private repos with Pages. Otherwise the repo must be public for the free tier of Pages to work.

## File structure

```
emi-training/
├── index.html              # Landing page + full roadmap
├── .nojekyll               # Prevents Jekyll processing on GitHub Pages
├── css/
│   └── main.css            # All styles (including audio player)
├── js/
│   └── progress.js         # Progress tracking, quiz logic, audio narration
├── modules/
│   ├── week-0.html         # Money flow foundation
│   ├── week-1.html         # What is e-money?
│   ├── week-2.html         # EMI · PI · Bank
│   ├── week-3.html         # Getting authorised
│   ├── week-4.html         # Safeguarding · CASS 15
│   ├── week-5.html         # Financial crime · AML
│   ├── week-6.html         # Consumer Duty
│   ├── week-7.html         # Complaints · APP fraud
│   ├── week-8.html         # Operational resilience
│   ├── week-9.html         # Prudential reporting
│   ├── week-10.html        # FCA supervision
│   ├── week-11.html        # Agents · cross-border
│   └── week-12.html        # Capstone · Intuit Ltd · 30-Q final test
└── README.md
```

## What this is and is not

**This is** a personal study programme. Educational content for a single learner who wants to become a competent UK EMI compliance practitioner.

**This is not** legal advice. It is not a substitute for the actual regulations, the FCA Approach Document, or qualified legal counsel. Before applying anything operationally — for Intuit Ltd or anywhere else — verify the actual permissions on the FCA Register and consult the actual rules.

The "Intuit Ltd as an EMI" framing throughout is a learning device. Different Intuit entities hold different UK regulatory registrations, and the real picture is more nuanced than the hypothetical EMI used for exercises. Always check the FCA Register for the current real position.

## Sources the content is drawn from

- The Electronic Money Regulations 2011 (UK)
- The Payment Services Regulations 2017 (UK)
- The FCA Handbook — particularly CASS 15, PRIN 12, SYSC 15A, SUP 15/16, DISP, BCOBS
- The FCA's *Payment Services and Electronic Money — Our Approach* (May 2026 draft)
- The Money Laundering Regulations 2017
- The Joint Money Laundering Steering Group (JMLSG) Guidance, Part II, Sector 3
- FCA Policy Statement PS25/12 (August 2025) — safeguarding for payments and e-money firms
- The PSR's APP fraud reimbursement requirement (October 2024)
- The FCA's Enforcement Watch newsletter (January 2026)
- Pay.UK and Bank of England publications on the UK payment rails
- Case law: *In the matter of Ipagoo LLP* (2022), *BlueCrest Capital Management v FCA* (2025), *TCPA v FCA*, *Käärmann* Final Notice (2024)

---

Built May 2026.
