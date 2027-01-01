# MakeMyAgent by Zenblox — marketing website

A separate marketing site for **MakeMyAgent**, a tradename of **Zenblox Super Intelligence**.

- This is **not** the existing Zenblox site at [www.zenblox.in](https://www.zenblox.in) and has no connection to the unrelated `makemyagent.ai` / Make My Agent LLP in Delhi.
- The core offer is a **flat ₹15,000 per agent**, positioned as a low-risk first project with the scope agreed upfront.
- Built with **Vite 8 + React 19 + TypeScript + React Router 7**, custom CSS and `lucide-react` icons. Fonts are self-hosted through Fontsource (Instrument Sans, Instrument Serif, JetBrains Mono).

---

## Run locally

Requires **Node.js `^20.19.0` or `>=22.12.0`** (Vite 8 requirement; developed and tested on Node 26.15.1).

```powershell
cd C:\Users\Zenblox\Studio\makemyagent-website
npm install
npm run dev
```

Then open <http://127.0.0.1:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server on `http://127.0.0.1:5173` |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run build` | Typecheck + production build into `dist/` |
| `npm run preview` | Serves the production build on `http://127.0.0.1:4173` |

> On this Windows machine, use `npm.cmd` in PowerShell if `npm` is blocked by the execution policy. A portable Node copy lives in `C:\Users\Zenblox\AppData\Local\Temp\opencode\node-v26.15.1-win-x64` if Node is not on your `PATH`.

---

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/agents` | Agent catalogue. Deep links: `/agents?agent=lead-response` (or any slug from `src/data/agents.ts`) opens that blueprint modal. |
| `/how-it-works` | Four phases, deliverables, operating pillars, industries |
| `/pricing` | Flat-fee offer, what one agent means, inclusions vs. extra scope, pricing FAQs |
| `/about` | Story, values, Zenblox parent panel, founder and offices |
| `/contact` | Browser-only brief builder. Deep links: `/contact?agent=<slug>` or `/contact?agent=custom` preselects the interest. |
| `/privacy`, `/terms` | Draft legal pages |
| anything else | Branded 404 page |

Routing uses `BrowserRouter`, so the hosting provider must rewrite unknown paths to `/index.html` (see the Amplify section).

---

## Where to edit things

| What | File |
| --- | --- |
| Price, contact details, founder, offices, WhatsApp/email helpers | `src/data/site.ts` |
| The nine agents, categories, slugs, timelines, guardrails, connector tags | `src/data/agents.ts` |
| Home copy: workspace demo, problem cards, marquee, Agent Finder, process steps, pricing card, trust bento, values, phases, deliverables, pillars, industries, pricing lists, extra-scope examples, FAQs | `src/data/content.ts` |
| Page copy for individual pages | `src/pages/*.tsx` |
| SEO titles and descriptions | Top of each page component via `usePageMeta(...)`; static defaults in `index.html` |
| Colours, fonts, spacing tokens | `src/styles/base.css` (`:root`) |
| Header, footer, modal, hero shell, CTA band, FAQ, marquee | `src/styles/layout.css` |
| Homepage sections | `src/styles/home.css` |
| Sub-page sections | `src/styles/pages.css` |
| Logos, favicon, social share image, robots.txt | `public/` |

### Assets

- `public/zenblox-wordmark.png` / `zenblox-wordmark-white.png` — trimmed Zenblox wordmark, derived from the supplied Zenblox logo files.
- `public/zenblox-si-lockup.png` / `zenblox-si-lockup-white.png` — trimmed Zenblox Super Intelligence lockup.
- `public/og-image.png` — 1200×630 social share card.
- `public/favicon.svg` — MakeMyAgent spark mark.

---

## Draft assumptions to confirm before launch

These are sensible working defaults, not confirmed business commitments. Review them before pointing a production domain at the site.

- [ ] **Price and fee rules:** flat ₹15,000 per agent; every additional agent is the same fee; no lock-in, no per-seat fees, no hidden charges. Confirm wording in `src/data/site.ts`, `src/data/content.ts` (`pricingIncludes`, `pricingPrinciples`, `pricingFaqs`) and `src/pages/PricingPage.tsx`.
- [ ] **What the fee includes:** the “Included in every ₹15,000 agent” list and the “Always agreed first, never a surprise” extra-scope examples on `/pricing`.
- [ ] **Timelines:** “typical first version 2–4 weeks” overall; per-agent timelines of 2–3 or 3–4 weeks in `src/data/agents.ts`; phase ranges (Week 0–1, 1–3, 2–4, ongoing) and process steps in `src/data/content.ts`.
- [ ] **“Flat-fee launch” framing:** the announcement bar, header CTA and hero badge describe a launch offer. Decide whether to add an end date or switch to always-on wording.
- [ ] **Capability and data claims:** “data is never used to train public models”, private/on-prem deployment options, scoped access, audit logs, human approval gates, “30-minute working session”, “monthly report”, and the office hours shown on `/contact` (Monday–Saturday, 10:00 am–7:00 pm IST).
- [ ] **About page:** founder role and bio, and the claim that work is delivered by “a team of engineers and enterprise AI practitioners”. Adjust to match reality.
- [ ] **Illustrative examples:** the hero workspace demo, approval card and metric bars are illustrative product visuals. Names and details in the demo (e.g. Shree Coatings, Unity Interiors, quote numbers, response times) are fictional sample data. No client logos, testimonials, case studies or verified performance statistics are used anywhere on the site.
- [ ] **Legal pages:** `/privacy` and `/terms` are practical draft templates (last updated 1 January 2027), not legal advice. Have a lawyer review them, especially the DPDP Act reference and the Anand, Gujarat jurisdiction clause.
- [ ] **Domain-dependent SEO:** `index.html` has no canonical URL yet, and `og:image` / `twitter:image` are root-relative. After connecting a production domain, add an absolute canonical URL and absolute image URLs, and add a sitemap entry to `public/robots.txt`.

---

## How the contact form works

There is **no backend and no form service**. The contact page:

1. Validates name, work email, company and workflow details in the browser.
2. Builds a plain-text brief locally.
3. Lets the visitor send it via pre-filled **WhatsApp** (`wa.me/917284061570`) or their own **email app** (`mailto:viral.shah@zenblox.in`), or copy it to the clipboard.

Nothing is stored or transmitted until the visitor chooses one of those actions. The privacy page reflects this behaviour. If you later add a form backend, analytics, or a CRM integration, update the privacy policy and the “does not store or transmit” wording on the contact page.

---

## Deploy to AWS Amplify Hosting

The repository includes `amplify.yml`, which runs `npm ci`, `npm run build`, and publishes `dist/`.

### Option A — Git-based deployment (recommended)

1. Push this project to GitHub, GitLab, Bitbucket or AWS CodeCommit. (`node_modules/` and `dist/` are gitignored.)
2. In the AWS Amplify console, choose **Hosting → Create new app → Deploy your app → Git provider**, authorize the provider, and select the repository and branch.
3. Amplify should detect the Vite/React settings and use `amplify.yml`. Confirm the build settings:
   - **Build command:** `npm run build` (defined in `amplify.yml`)
   - **Output directory:** `dist`
   - **Node:** the repo includes `.nvmrc` with `22`, which Amplify reads to select Node 22 for the build. Vite 8 needs Node `^20.19.0` or `>=22.12.0`. If the build log shows an older Node version, add `nvm use 22` (or `nvm use 24`) as the first `preBuild` command in `amplify.yml` or pick a newer Node in the Amplify console build settings.
4. **Add the SPA rewrite rule** (required for direct links such as `/pricing` or `/agents?agent=lead-response`):
   - Amplify console → your app → **App settings → Rewrites and redirects → Edit → Add rule**
   - **Source address:** `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>`
   - **Target address:** `/index.html`
   - **Type:** `200 (Rewrite)`
   - Save.
5. Deploy. The first build takes a few minutes.
6. **Connect a custom domain:** **App settings → Domain management → Add domain**, follow the DNS instructions, and wait for the managed SSL certificate.
7. Once the live domain is known:
   - Add an absolute canonical link in `index.html`.
   - Change `og:image` and `twitter:image` in `index.html` from `/og-image.png` to `https://YOUR-DOMAIN/og-image.png`.
   - Add a `Sitemap:` line to `public/robots.txt` and generate `public/sitemap.xml` if wanted.
   - Commit and let Amplify redeploy, or trigger a redeploy from the console.
8. Smoke-test the live domain: `/`, all top-level routes, a deep link opened in a fresh tab (`/agents?agent=lead-response`), an unknown path (should show the branded 404), the Agent Finder, the modal, the FAQ and the contact brief builder.

### Option B — Manual zip deploy

1. On your machine, run `npm ci` then `npm run build` inside this folder.
2. Zip the **contents** of `dist/` (not the `dist` folder itself) — `index.html`, `assets/`, images, etc. — at the root of the zip.
3. Amplify console → **Hosting → Deploy without Git provider → Drag and drop**, upload the zip, and choose an app name and environment/branch name.
4. Add the same **200 rewrite rule** from step 4 above.
5. Manual deploys do not update automatically; repeat this process after every content change.

### Notes

- No environment variables are required for the current site.
- No analytics or cookies are installed. If you add Google Analytics, Meta Pixel, Clarity, or a chat widget later, update `src/pages/PrivacyPage.tsx` and consider a consent banner.
- `amplify.yml` caches `node_modules/**/*`; dependencies are still installed deterministically with `npm ci` from `package-lock.json`.
- If `nvm` is unavailable in a future Amplify build image, remove the `.nvmrc` file and select Node 22.12+ through the Amplify build image/environment settings instead.

---

## Project structure

```
makemyagent-website/
├─ amplify.yml
├─ .nvmrc
├─ index.html
├─ package.json
├─ vite.config.ts
├─ tsconfig.json
├─ public/
│  ├─ favicon.svg
│  ├─ og-image.png
│  ├─ robots.txt
│  └─ zenblox-*.png
└─ src/
   ├─ main.tsx
   ├─ App.tsx
   ├─ components/      Header, Footer, PageHero, CtaBand, Faq, Marquee,
   │                   AgentWorkspaceDemo, AgentFinder, AgentModal,
   │                   PriceSpotlight, Reveal, Logo
   ├─ data/            site.ts, agents.ts, content.ts
   ├─ hooks/           usePageMeta.ts, usePrefersReducedMotion.ts
   ├─ pages/           Home, Agents, HowItWorks, Pricing, About, Contact,
   │                   Privacy, Terms, LegalPage, NotFound
   └─ styles/          base.css, layout.css, home.css, pages.css
```
