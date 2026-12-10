# Fintarg website — implementation and launch checklist

## Implemented in this codebase
- [x] Added a scroll-responsive illustrative month-end cashflow narrative with reduced-motion behavior.
- [x] Added an interactive, keyboard-operable illustrative product preview carousel with clear static/demo-data fallback labels.
- [x] Added matching copy changes to the Personal / Business feature toggle.
- [x] Added generated Open Graph and X/Twitter social preview routes.
- [x] Added a requirements-by-requirements status matrix in `REQUIREMENTS-STATUS.md`.
- [x] Git ignore rules exclude all real `.env*` files while retaining `.env.example`.
- [x] Contact API enforces the owner-controlled enable flag on the server, requires an HTTPS production URL, strictly checks Turnstile hostname/action, and applies a streaming request-size limit.
- [x] Branded SVG favicon, responsive page structure and theme/navigation interactions.
- [x] Scroll-led month-end cashflow narrative with an illustrative balance/shortfall/savings sequence and reduced-motion-safe transitions.
- [x] Personal/Business selector updates both feature cards and the supporting heading/copy.
- [x] Branded Open Graph and X/Twitter social image routes generated locally without stock imagery.
- [x] Light-theme accent and form-error tokens adjusted for stronger text contrast; formal WCAG verification remains outstanding.
- [x] Home, product, business, about, contact, privacy and terms routes.
- [x] Illustrative product showcase clearly distinguished from real product screenshots.
- [x] Contact API validates fields, allowed interest values, consent and honeypot; enforces a request-size limit; verifies Turnstile server-side; checks the configured site hostname; and forwards validated fields only to Formspree.
- [x] Contact form stays disabled until the public enable flag and Turnstile site key are configured.
- [x] Cal.com URL is accepted only from the Cal.com HTTPS domains before it is rendered as a link/embed.
- [x] Privacy and Terms pages expanded into structured publication drafts with unresolved owner/legal inputs called out rather than invented.
- [x] Sitemap and robots routes avoid publishing localhost URLs as production URLs when no site domain is configured.
- [x] Optional analytics remains disabled unless explicitly configured.
- [x] Removed unverified default app, repository and company URLs; related external links remain hidden until owner-approved HTTPS URLs are configured.
- [x] Added optional HTTPS validation for app, repository and company URLs to the environment checker.
- [x] Added typecheck and combined check scripts, GitHub handoff instructions and LF line-ending rules.

## Owner / account configuration still required
- [ ] Create a Formspree form connected to the owner-approved inbox; set `FORMSPREE_ENDPOINT`.
- [ ] Create a Cloudflare Turnstile widget for the exact production hostname; set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.
- [ ] Submit a real test form and confirm delivery to the correct inbox. Only then set `NEXT_PUBLIC_CONTACT_FORM_ENABLED=true`.
- [ ] Provide the team's actual Cal.com event URL and test the booking link/embed.
- [ ] Confirm the official portfolio domain and set `NEXT_PUBLIC_SITE_URL` to its canonical HTTPS origin.
- [ ] Confirm official company/app/repository URLs and contact/privacy email with the owner.
- [ ] Owner/legal reviewer to confirm the legal entity, registered address, purposes/lawful basis, privacy request channel, retention schedule, provider contracts/transfers and any applicable user rights; then approve the Privacy Notice.
- [ ] Owner/legal reviewer to approve intellectual-property, warranty/liability, governing-law, dispute and contact wording; then approve Terms.
- [ ] Provide approved real product screenshots and demo video captured with demo data; replace illustrative preview only after approval.
- [ ] Confirm feature availability and every product/security statement against the live app and repository.

## Verification before release
- [ ] Confirm the local `package-lock.json` is present and committed; the source archive intentionally does not replace the owner's current lockfile.
- [ ] Review `REQUIREMENTS-STATUS.md` and close all non-owner testing items before launch.
- [ ] Run `npm install` to generate/refresh `package-lock.json`, then run `npm run check` on the target Node.js version. This prepared archive has not been build-verified because dependencies could not be installed in the review runtime.
- [ ] Test contact form success, validation failures, honeypot, Turnstile rejection and real email delivery.
- [ ] Test Cal.com booking on mobile and desktop.
- [ ] Check all pages, links, theme, keyboard navigation and mobile layouts.
- [ ] Run Lighthouse and accessibility checks; fix reported issues before claiming a score.
- [ ] Verify the scroll narrative, theme contrast, social image routes and responsive layouts in real desktop/mobile browsers.
- [ ] Confirm hosting terms are suitable for the intended commercial use.

## Important status
The cashflow narrative and interactive illustrative preview have been added to the source. They do not replace real app screenshots or an approved looping demo video.

The non-owner-dependent scroll narrative, dynamic audience toggle copy, social-card routes and initial light-theme contrast corrections are implemented in this handoff. Code-level integrations and draft legal pages are prepared, but live third-party services, real product media, legal approval, browser-based acceptance tests and production publication cannot be truthfully marked complete until the required owner inputs and end-to-end tests are supplied.
