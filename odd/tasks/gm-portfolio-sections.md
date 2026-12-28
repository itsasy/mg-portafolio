# Replace the portfolio section with four clear project groups

## Objective
Replace the current “Proyectos autorizados” presentation with “Nuestro portafolio” while keeping the existing G&M visual identity and every other page section intact.

## Problem and why
The current `services` branch exposes six capability/demo records as “Caso demostrativo autorizado” and does not reflect the user's actual project history. The new portfolio must distinguish client projects from collaborations on existing platforms and from capability examples, so visitors do not infer unconfirmed ownership or client deployments.

## Scope
- Featured projects (6): Sabor a Cacao, Alerta San Luis, YASTA, MedicalRoma, Sector Aeronáutica, FACTURER.
- More projects (5): Resistiré, El Tunantero, Dashboard de recompensas de Tynda, Vacdom, Verbarrator.
- Collaborations and platform evolution (4): Qualus, FIE Micro App, Myngly, Helios.
- Technology solutions (6): Detección de amenazas de red, Sistema de asistencia inteligente, Motor de recomendación de catálogo, Portal de gestión operativa, Integración ERP y facturación, Tablero de indicadores comerciales.
- Keep a detail link for every card using the existing project detail route. Keep project copy in the existing JSON-backed data/localization structure.
- Resistiré and El Tunantero must be described as solutions derived from Alerta San Luis.
- Collaboration copy must state G&M's contribution to existing platforms, never imply full greenfield delivery.
- Capability examples must be presented as demonstrations of G&M's technical capabilities, with no unconfirmed client or commercial claims.
- Reuse only suitable existing project imagery. Use a clearly illustrative, replaceable branded placeholder wherever a suitable image is absent; never present a mockup as a real product screenshot.
- Restore the project detail modal on click for every project category; keep an internal link from the modal to the full detail page.
- Use the existing technology-solution image assets for the matching six solution entries; use the generic placeholder for client projects unless a suitable confirmed asset exists.
- Reduce the featured grid's visual footprint while keeping its visual priority and responsive layout.
- Remove the floating `PROYECTO NN` badge from project cards; keep the project identifier in the detail modal.

## Constraints
- Do not redesign Inicio, Nosotros, Servicios, Criterio de trabajo, Contacto, or project detail content outside what is required to keep the portfolio links working.
- Preserve the current visual system and responsive behavior; scope new styles to the portfolio.
- Avoid duplicate slugs/projects and remove any GitHub access from portfolio cards if present.
- Preserve the pre-existing user changes in `astro.config.mjs` and `.atl/`.
- Do not commit or push without separate user authorization.

## Authorized edit surface
- `src/data/projects.json`
- `src/data/site.ts`
- `src/data/locales/es-PE.json`
- `src/data/locales/es-AR.json`
- `src/data/locales/en.json`
- `src/pages/index.astro`
- `src/pages/proyectos/[slug].astro`
- `src/styles/global.css`
- `public/images/projects/portfolio-placeholder.svg` (new file only if no suitable existing placeholder can be reused)
- `odd/tasks/gm-portfolio-sections.md`

## Acceptance criteria
- [ ] The section heading and subtitle match the requested “Nuestro portafolio” copy.
- [ ] Exactly 21 unique portfolio entries appear once each in the specified four groups (6, 5, 4, 6).
- [ ] Featured cards are visually larger than the compact cards in the other three groups.
- [ ] Every card has a non-empty image, project name, concise description, and working detail link.
- [ ] The existing detail route remains valid for every entry; no GitHub link is presented as project evidence.
- [ ] Clicking any project card opens an accessible detail modal populated from that project's JSON record; the modal keeps a link to its full detail page.
- [ ] The six technology solutions use their matching existing image assets instead of the generic placeholder.
- [ ] Featured cards remain visually emphasized but use a balanced layout that is not oversized.
- [x] Project cards do not show a floating project-number badge; the modal retains its identifier.
- [ ] Resistiré and El Tunantero explicitly retain their relationship to Alerta San Luis.
- [ ] Qualus, FIE Micro App, Myngly, and Helios are clearly labeled as collaborations/evolution work.
- [ ] The six capability examples are not attributed to unconfirmed clients or commercial deployments.
- [ ] All existing non-portfolio sections and their content remain unchanged; the portfolio stays responsive.
- [ ] JSON structure and localization remain buildable.

## Checklist and route
- [x] T1 — Modeled the four groups and 21 entries in the JSON data, using only supplied facts and avoiding unconfirmed client/result claims.
- [x] T2 — Restored a universal project detail modal for clicks on all project artworks, retained full-detail links, and reduced the featured footprint to a balanced three-column desktop grid.
- [x] T3 — Mapped all six existing generated solution images to their matching capability records; client projects retain the replaceable placeholder.
- [x] T4 — Implemented the modal, featured-grid sizing adjustment, and six image mappings in one bounded UI/data work unit; preserved other sections and existing user changes.
- [x] T5 — Removed the floating project-number badge and its unused card-only styles while preserving the modal identifier.
- [x] T6 — Restored the numbered screenshot walkthrough for the six solution records from the original flow and focus data. Restored their original technology lists and aligned card tags with modal technologies.
- [x] T7 — Restored the original three-visible-card expansion and collapse interaction for technology solutions, the animated step connectors and automatic progression after selecting a step. Solution card tags now read the same technology data as the modal in both languages.
- [x] T8 — Combined featured and additional projects in one section, with six initially visible cards and a localized expand/collapse button for the remaining five.
- [x] T9 — Removed magnetic pointer movement from the inquiry button in favor of a small hover lift, kept the philosophy quote fully visible in one color, and removed the GitHub social button.

## Verification
- `npm run build` — passed; Astro generated 22 pages total, including all 21 project detail routes.
- `git diff --check` — passed; Git reported only its line-ending normalization warning for `src/data/projects.json`.
- `package.json` has no test script or test runner; no meaningful test-first RED check was available.
- Structural assertion — passed: counts were `{"featured":6,"more":5,"collaborations":4,"solutions":6}`; slugs were unique; every entry had an image.
- Detail-route and GitHub assertion — passed: all 21 generated route files exist and the portfolio markup contains no GitHub reference.
- Rendered-page assertion — passed: `dist/index.html` contains 21 portfolio cards and all four group headings. The initial shell invocation had a quoting error; the corrected PowerShell here-string invocation passed.
- Modal assertion — passed: the dialog and click handler are present, the modal links to each project's full detail route, and the rendered page contains 21 cards. An initial shell quoting attempt failed; a PowerShell here-string rerun passed.
- Test-first — observed RED before the correction because all six solution images still pointed at the placeholder; the same structural assertion passed after the mapping.
- Desktop/mobile visual inspection — passed in the local browser at desktop and 390×844 mobile sizes: featured cards use three columns on desktop and one column on mobile; the six solution images render; the modal opened for a featured client project and a technology-solution card and remained scrollable on mobile.
- Badge-removal assertion — passed: `project-number` markup, script lookup, CSS rule, and badge tokens are absent from the card implementation; modal project numbering remains.
- Solution presentation — `npm run build` and `git diff --check` passed; a rendered-page assertion confirmed the hidden remainder and expansion button, six solution records and matching technology lists. An initial shell quoting attempt failed; the PowerShell here-string rerun passed.

## Progress
- Exploration confirmed that this branch currently has six demo/capability entries, a three-card-plus-hidden-remainder presentation, an existing JSON data model, dynamic detail pages, and only six unsuitable or unverified images for the requested real projects.
- Forecast: above 400 authored changed lines because this touches 21 records, localization, and four portfolio presentations. Delivery strategy: `ask-on-risk`; ask the user to choose a chain strategy before any future above-budget commit.
- Current task state: T2/T3/T4/T5 correction code, command-based checks, and desktop/mobile visual inspection are complete. Native review remains pending because the current untracked-file selection has not been supplied.

## Next step
Resolve the native review's untracked-file selection before claiming review completion. Keep the existing `astro.config.mjs` and `.atl/` changes intact; do not commit or push without separate authorization.
