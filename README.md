# Fintarg Portfolio Website

A Next.js App Router portfolio/pitch website aligned with **Fintarg Portfolio Website: SRS, FRS and Structure (December 2026, v1.0)**.

## Included in this project

- Home page sections: hero/CTAs, scroll-led month-end cashflow narrative, personal/business feature switch with matching copy, product showcase fallback, how it works, Sri Lanka context, security, architecture/stack, LKR savings calculator, engagement tiers, FAQ and final CTA.
- Routes: `/`, `/product`, `/business`, `/about`, `/contact`, `/privacy`, `/terms`, plus a custom 404 page.
- Persistent dark/light theme, sticky navigation, responsive mobile menu, accessible form labels, native validation, reduced-motion CSS fallback.
- Contact/demo request form with honeypot field and success/error states. It posts to a server route that validates fields, verifies Cloudflare Turnstile server-side, then forwards to Formspree. It deliberately does not pretend to send when credentials are missing.
- Optional Cal.com booking embed/link.
- Feature and FAQ copy is stored in JSON files under `content/`; locale metadata is prepared under `content/locales/` for future Sinhala and Tamil translations.
- About page includes a non-promissory, validation-led roadmap.
- Product page now includes an accessible, interactive illustrative preview carousel; it is explicitly not represented as real app screenshots.
- Route-specific metadata, generated branded Open Graph and X/Twitter images, Organization + SoftwareApplication JSON-LD, `sitemap.xml` and `robots.txt` routes.
- Basic security response headers and optional cookie-free Plausible CTA/form events.
- Accessibility refinements: skip link, visible keyboard focus, active-page navigation state, Escape-to-close mobile menu, pressed states for toggles and labelled FAQ disclosures.
- Branded SVG favicon; tablet navigation/card layouts; sitemap and robots routes avoid publishing localhost URLs as production URLs when the site domain is not configured.
- Client-side calculator; values are not stored or sent.

## Run locally

1. Install Node.js 18.17 or later.
2. Extract the ZIP and open the project folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local` and replace the placeholder values.
5. Run `npm run dev` and open the local URL printed in the terminal (Next.js may choose port 3001 if 3000 is already in use).
6. Before release, run `npm run build` and test on phone and desktop.


## GitHub handoff

1. Run `npm install` in the project folder. This generates `package-lock.json`; commit that lockfile so installs are reproducible.
2. Run `npm run check:config`, `npm run lint`, `npm run typecheck` and `npm run build`. The configuration check is expected to report owner-supplied values as missing until they are provided.
3. Confirm `.env.local` is not staged. The `.gitignore` excludes `.env*` except the safe `.env.example` template. Never commit API keys, Turnstile secrets, Formspree credentials or deployment secrets.
4. Initialise the repository with `git init`, stage the source, review `git status`, commit, then add the GitHub remote and push the intended branch.
5. Keep the GitHub repository private unless the owner explicitly approves public source publication.

Example commands (replace the remote with the repository URL created by the owner):

```powershell
git init
git add .
git status
git commit -m "Prepare Fintarg portfolio website"
git branch -M main
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

## Required external configuration before real-world use

### Contact form (required for email delivery)

1. Create a Formspree form using the inbox approved by Raxwo/Fintarg.
2. Create a Cloudflare Turnstile widget for the deployed domain.
3. Set `FORMSPREE_ENDPOINT`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in the deployment environment. Keep the secret server-only.
4. Set `NEXT_PUBLIC_CONTACT_FORM_ENABLED=true` only after all three values are present and valid. Until then the form remains disabled.
5. Restart/redeploy after changing environment variables.
6. Submit a real test request and confirm it arrives in the intended inbox.

The server route validates name, email, message and consent, checks a honeypot, verifies the Turnstile token with Cloudflare, then forwards only validated fields to Formspree. Do not claim the form is live until a real delivery test succeeds.

### Cookie-free analytics (optional)

Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to the approved site domain to load Plausible and enable the CTA/form events. Leave it blank to keep analytics disabled. Update the privacy notice to identify the analytics provider before enabling it.

### Demo booking (optional)

Set `NEXT_PUBLIC_CALCOM_URL` to the team's actual Cal.com event URL. The contact page shows an embed and a direct link. Confirm that the selected Cal.com event permits embedding; if the provider blocks iframe embedding, the direct link remains available.

### App, repository, company and site URLs

Set the values in `.env.local` to the official URLs approved by Raxwo. `NEXT_PUBLIC_SITE_URL` must be the deployed portfolio website URL (not the Fintarg app URL), so sitemap URLs are correct.

## Items intentionally awaiting the product owner

- Real product screenshots and an approved looping demo video (the current showcase remains visibly labelled as an illustrative fallback).
- Approved demo-booking URL, official contact/privacy inbox and any approved pricing or security wording.
- The contact form requires the approved Formspree endpoint and Cloudflare Turnstile site/secret keys; delivery must be tested before launch.

## Assets that must come from the product owner

The PDF requires a looping product demo video and an interactive screenshot carousel. The current showcase is clearly labelled as an illustrative CSS fallback; it is not a real Fintarg screenshot. Add approved screenshots captured from the live app with demo data only, and a short approved demo video, before presenting the showcase as real product footage. Do not use real customer financial data or stock imagery.

## Before launch

- Review and approve the expanded Privacy and Terms drafts with Raxwo (Pvt) Ltd; add official privacy/contact details, retention and data-rights information, governing law and approved liability terms. The pages explicitly remain drafts until these inputs are confirmed.
- Verify every feature and security statement against the live app and repository. The site intentionally avoids unverified metrics, awards, bank partnerships and certification claims.
- Configure and test the Formspree inbox and Cloudflare Turnstile server verification, plus the booking URL.
- Add approved screenshots/video and verify mobile rendering.
- Configure privacy-friendly, cookie-free analytics if required and publish an accurate privacy notice for the provider and events.
- Run Lighthouse and accessibility checks. SRS targets: Lighthouse 90+ in all categories, LCP under 2.5s on 4G, CLS under 0.1 and WCAG 2.2 AA.
- The SRS notes Vercel Hobby is intended for non-commercial use. Check the current host terms or use a suitable free-tier host for the commercial pitch site.

## Content and localisation

Feature cards and FAQ entries can be edited in `content/features.json` and `content/faq.json` without changing React components. `content/locales/en.json` records the English launch locale, LKR formatting locale and future Sinhala/Tamil locale identifiers. Sinhala and Tamil copy is intentionally not machine-invented; add reviewed translations before enabling language switching.

## Stack

Next.js 14 App Router, React 18, TypeScript and custom CSS. The installed Next.js 14 line is a legacy baseline. A major-version upgrade is intentionally not included in this handoff. The starter keeps dependencies light and respects `prefers-reduced-motion`. The dependency versions are intentionally unchanged in this handoff; review and apply security updates in a separately tested upgrade. The architecture cards describe the Fintarg product stack from the supplied specification; the portfolio website itself is a separate front end.

### Check local configuration

Copy `.env.example` to `.env.local`, fill only values supplied by the service/account owners, then run `npm run check:config`. The checker reports missing/invalid configuration without printing secret values. Keep `.env.local` private and never commit or share `TURNSTILE_SECRET_KEY`. Do not set `NEXT_PUBLIC_CONTACT_FORM_ENABLED=true` until the real Formspree endpoint and both Turnstile keys are installed and an end-to-end delivery test has passed.
