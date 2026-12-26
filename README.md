# Hexoda — Portfolio

**Live:** https://ridhoauliama97.github.io/  
**Repository:** https://github.com/ridhoauliama97/web-portfolio  
**Mirror (project Pages):** https://ridhoauliama97.github.io/web-portfolio/

A personal portfolio for **Ridho Aulia (Hexoda), Full Stack Developer & Tech & AI Enthusiast**, rebuilt from the scroll-driven design language of [plural.tools](https://plural.tools/) (inspected live with REA) as an original project showcase.

- **Email:** `ridhoauliama97@gmail.com`
- **GitHub:** [github.com/ridhoauliama97](https://github.com/ridhoauliama97)
- **LinkedIn:** [id.linkedin.com/in/ridhoauliama97](https://id.linkedin.com/in/ridhoauliama97)

The page keeps the reference's rhythm — fixed pill navigation, dotted canvas, oversized display type, toy-like mascots, sticky scroll scenes, workspace mock-ups, dark “memory” chapter, stack toggles, pricing cards, contact section, FAQ and giant footer wordmark — while every mascot, preview, project, line of copy and piece of code here is original.

![Hexoda portfolio preview](./public/og.png)

## Run it locally

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # production bundle in dist/
npm run preview    # preview the production build
npm run typecheck  # TypeScript check
```

Requires Node.js 20+.

## Routes

| Route | What it is |
| --- | --- |
| `/` | The full scroll story: hero → craft chapters + customizer → selected work → idea cloud → process → how I work + stats → details/memory → stack → why one partner → packages → contact → FAQ → footer. |
| `/work/:slug` | Case-study pages for `nova`, `lumen`, `orbit`, `kite`, `pulse`, `harbor`. |
| `/colophon` | How the site is designed and built. |
| `/privacy`, `/terms`, `/cookies` | Plain-language legal notes. |
| anything else | A friendly 404 with a route back home. |

Routing uses the History API with SPA fallbacks included for Vercel (`vercel.json`) and Netlify (`public/_redirects`). On other static hosts, point unknown routes at `index.html`.

## What's inside

- **Hero** — eyebrow badge, two-line display headline, validated email hand-off, tilt-on-scroll workspace mock-up with an auto-cycling project simulation and live checklist.
- **Craft story** — seven sticky chapters (`Strategy`, `Design`, `Frontend`, `Backend`, `Creative`, `Launch`, `Yours`). The first six pair an original SVG mascot with a discipline and a case-study link; `Yours` is an interactive customizer (shape, colour, mood, “Surprise me”) that can start a prefilled project note.
- **Selected work** — six project cards with hand-built HTML/CSS product previews (no screenshot images). Each opens a complete case study.
- **Idea cloud** — clickable project prompts or a free-text starting point that feeds the contact form.
- **Process** — a four-phase sticky workspace (Scope → Blueprint → Build → Launch).
- **How I work** — three sticky workspace scenes (plan, build, QA) followed by three stat interludes (`1`, `6`, `0`).
- **Details / memory** — dark sticky chapter where three “craft notes” build up as you scroll. The fixed nav switches to a dark theme here automatically.
- **Stack toggles** — real switches; turning lanes off filters the stack chips and changes the summary.
- **Why one partner** — connected craft mascots and a side-by-side comparison with the usual agency chain.
- **Packages** — three engagement cards (free intro call, fixed-scope launch sprint, monthly product partner).
- **Contact** — complete client-side validation, project-type chips, and **direct delivery to the inbox** via FormSubmit's AJAX endpoint (`https://formsubmit.co/ajax/ridhoauliama97@gmail.com`). Sending, success, activation-needed and failure states are handled in the UI; failures fall back to a prefilled email draft and copy-email / copy-note buttons.
- **FAQ** — accessible accordion with animated disclosure.
- **Footer** — quick email hand-off, section/social/legal links and oversized wordmark.
- **Cookie notice** — honest “no tracking cookies” note that remembers its dismissal in `localStorage`.
- **First-visit preloader**, pointer-reactive canvas background and mobile full-screen menu are all included.
- **Motion** respects `prefers-reduced-motion`; the page never hijacks scrolling, and scenes advance by normal scroll progress. Anchor navigation uses a distance-aware eased scroll so long jumps stay quick.

## Make it yours

All content lives in one typed file: [`src/data/portfolio.ts`](./src/data/portfolio.ts).

| What to edit | Where |
| --- | --- |
| Name, role, email, availability, hero copy, social URLs | `site`, `socials` |
| Projects and case studies | `projects` (slug, copy, stack, services, highlights, accent colours) |
| Mascot chapters and customizer options | `crafts`, `customShapes`, `customColors`, `customEyes` |
| Idea-cloud chips | `ideaChips` |
| Process phases, film scenes/stats, memory exchanges | `processPhases`, `filmActs`, `memoryExchanges` |
| Stack lanes | `stackGroups` |
| Packages and **sample pricing** | `packages` |
| FAQ and legal pages | `faqs`, `legalPages` |

Other custom points:

- **Colours, typography, spacing tokens:** `src/styles/base.css` (`:root` variables).
- **OG image, icons, manifest:** `public/og.png`, `public/favicon.ico`, `public/icon-*.png`, `public/apple-touch-icon.png`, `public/site.webmanifest`.
- **Fonts:** `public/fonts/` (Funnel Display and Inter, both open-source OFL families, self-hosted).
- **Canonical domain:** `index.html`, `public/robots.txt` and `public/sitemap.xml` point to `https://ridhoauliama97.github.io/`.

### GitHub Pages deployment

- `npm run build` builds the project-site version with base `/web-portfolio/` (used by the `gh-pages` branch of `web-portfolio`).
- `npm run build:root` builds the user-site version with base `/` (used by `ridhoauliama97.github.io`).
- Both builds copy `index.html` to `404.html` so deep links like `/work/nova` resolve through the client-side router on GitHub Pages, and include `.nojekyll`.
- `src/lib/router.tsx` strips/prefixes the Vite base automatically, so the same source works at both `/` and `/web-portfolio/`.

### Contact form delivery (FormSubmit)

1. The form posts JSON to `https://formsubmit.co/ajax/ridhoauliama97@gmail.com` with `name`, `email`, `projectType`, `message`, reply-to and subject fields.
2. **FormSubmit requires a one-time activation.** The first submission sent to a new email triggers an “Activate Form” email from FormSubmit to `ridhoauliama97@gmail.com`. The activation email has been requested during setup — open it and click **Activate Form** once.
3. Until activation is complete, the UI shows a clear one-time activation message. After activation, every valid submission is delivered straight to the inbox. If the provider is unreachable, visitors get an error state with a prefilled `mailto:` fallback.
4. If you change `site.email`, update it in `src/data/portfolio.ts` — the FormSubmit endpoint follows it automatically — and repeat activation for the new address.

> **Before publishing:** the email and social links are set to your real details; the six case studies, package prices, response times and stack chips are sample portfolio content that you can replace with your own.

## Project structure

```text
public/                 fonts, favicon, app icons, OG image, robots, sitemap, SPA fallbacks
src/
  App.tsx               router shell, page resolution, titles/descriptions
  main.tsx              entry + stylesheet imports
  data/portfolio.ts     all portfolio content
  lib/router.tsx        History API router, Link, distance-aware scroll helpers
  lib/inquiry.ts        shared inquiry draft shape
  hooks/useScene.ts     sticky-scene index + progress helpers
  components/           Nav, Hero + HeroMockup, Mascots, CraftStory, WorkGrid,
                        ProjectMockup, IdeaCloud, ProcessStory, FilmStory,
                        MemoryStory, StackSection, PartnerBand, PackagesSection,
                        ContactSection, FaqSection, Footer, Preloader, BgCanvas,
                        CookieNotice, Confetti, Logo
  pages/                HomePage, ProjectPage, LegalPage
  styles/               base, home (hero/workspace), story (craft/work/ideas),
                        process (process/film/memory), sections (stack/relay/packages),
                        contact (contact/FAQ), mockups, pages, low-height
```

## Verification

- `npm run build` and `npm run typecheck` pass.
- Browser QA (Playwright against local Chrome) covered desktop 1440×1000, wide 1920×1080, tablet 768×1024, phone 390×844, short phone 375×667 and small phone 320×568 with no horizontal overflow and no console/page errors.
- 60 interaction checks passed across the preloader, cookie notice, updated SEO/contact metadata, renamed craft chapters (`Strategy` → `Launch`), hero validation/prefill, customizer, idea chips, package CTAs, stack switches, FAQ, footer quick form, contact validation, direct FormSubmit success / failure / activation states, case-study navigation, legal pages, 404, dark nav switching, mobile menu (focus, Escape, scroll lock) and reduced-motion behaviour.
- FormSubmit endpoint verified live with `curl`: the endpoint responds and the one-time activation email was requested for `ridhoauliama97@gmail.com`; browser tests mock success, failure and activation responses.
- axe-core audit (WCAG 2.0/2.1/2.2 A/AA + best practices) reported **0 violations** on the home page (default and customizer states), a case-study page, the colophon, mobile home and the open mobile menu.

## Design reference & credits

- **Design reference:** [plural.tools](https://plural.tools/) (REA capture evidence `ev_eb37e38e9822adc5e5fe119c381589ee0c81aaeab74347e6e07d6d1541cb7092`), used to study layout rhythm, typography scale, interaction patterns and page structure. No Plural brand assets, copy, 3D renders, logos or source code were copied; all illustrations, mock-ups, mascots, copy and implementation are original to this project.
- **Fonts:** Funnel Display and Inter are self-hosted under the SIL Open Font License 1.1.
- **Built with:** React 18, TypeScript, Vite, Lucide icons and hand-written CSS/SVG/canvas. No analytics, trackers or third-party scripts on page load; the contact form calls FormSubmit.co only when a visitor submits it.
