# Fintarg portfolio — requirements status

This status is mapped to the supplied **Fintarg Portfolio Website: SRS, FRS and Structure** (Version 1.0, December 2026). It distinguishes code work from items that require owner-supplied material, credentials, legal approval, or real-world testing.

## Functional requirements

| ID | Requirement | Current status | Notes |
|---|---|---|---|
| FR-01 | Hero, Book a demo and Open the app CTAs | Implemented / owner URL pending | Demo CTA works internally; app CTA appears only after the approved app URL is configured. |
| FR-02 | Scroll narrative for cashflow problems | Implemented | Cashflow story responds to section visibility and has a reduced-motion fallback. Figures are explicitly illustrative. |
| FR-03 | Feature bento grid | Implemented | Personal and business feature sets are stored in `content/features.json`. |
| FR-04 | Looping demo video and interactive screenshot carousel with static fallback | Partially implemented | Accessible interactive illustrative preview and static fallback are implemented. Real screenshots and an approved looping video require owner-supplied demo assets. |
| FR-05 | Personal / Business toggle | Implemented | Toggle updates feature cards and supporting heading/copy. |
| FR-06 | How it works, 3–4 steps | Implemented | Four steps are present. |
| FR-07 | Built for Sri Lanka | Implemented | LKR, payroll and local document context are presented without unsupported legal claims. |
| FR-08 | Security and trust section | Implemented / repo URL pending | Claims are qualified and describe controls from the supplied product specification. Repository link appears after the official URL is configured. |
| FR-09 | Architecture and technology stack | Implemented | Architecture cards describe the Fintarg product stack, not the portfolio site's backend. |
| FR-10 | Engagement/pricing and FAQ | Implemented / pricing approval pending | Personal, business and custom conversations are shown. No unapproved prices or availability claims are invented. FAQ content is JSON-backed. |
| FR-11 | Client-side calculator | Implemented | Runs in the browser; values are not persisted or sent. Output is labelled illustrative. |
| FR-12 | Contact/demo form, validation, spam protection and success state | Code implemented / credentials and delivery test pending | Server validates input, honeypot, consent and Turnstile, then forwards to Formspree. Form remains disabled until configured and tested. |
| FR-13 | Booking embed | Code implemented / booking URL pending | Cal.com embed and direct-link fallback appear only for an approved Cal.com URL. |
| FR-14 | Persistent dark/light theme | Implemented | Preference is stored locally when browser storage is available. |
| FR-15 | Sticky navigation, scroll-spy, mobile menu and CTA | Implemented | Mobile menu supports Escape and active-section indication. |
| FR-16 | Cookie-free CTA and form analytics | Code implemented / analytics domain and privacy review pending | Plausible integration is disabled by default and only loads when configured. CTA and successful form events are instrumented. |
| FR-17 | Privacy, Terms and 404 | Draft/code implemented / legal approval pending | Privacy and Terms are publication drafts, not legal approval. Custom not-found page is present. |
| FR-18 | Raxwo credit and company/app links | Credit implemented / official URLs pending | Company name is displayed; links appear only when owner-approved URLs are configured. |

## Non-functional requirements

| ID | Requirement | Current status | Remaining work |
|---|---|---|---|
| NFR-01 | LCP <2.5s on 4G, CLS <0.1, Lighthouse 90+ all categories | Not verified | Run Lighthouse against a deployed production build on representative mobile/desktop profiles and fix measured findings. |
| NFR-02 | WCAG 2.2 AA, keyboard, 4.5:1 contrast | Partially implemented; not certified | Keyboard/focus/labels/reduced motion have code support; complete automated and manual WCAG audit, including contrast measurements. |
| NFR-03 | Reduced-motion fallback | Implemented in CSS and cashflow story | Verify with OS reduced-motion setting on supported browsers. |
| NFR-04 | Semantic HTML, OG/Twitter, sitemap, JSON-LD | Implemented | Canonical production domain and owner URLs must be configured before deployment. |
| NFR-05 | No cookies before consent, privacy-friendly analytics, spam-protected forms | Code prepared; provider configuration/review pending | Analytics disabled by default. Verify provider behavior/consent obligations and test Turnstile on the production hostname. |
| NFR-06 | English launch, Sinhala/Tamil-ready structure, LKR formatting | Partially implemented | English and `en-LK` metadata are present; Sinhala/Tamil identifiers are prepared, but reviewed translations are not supplied. |
| NFR-07 | Maintainable JSON/MDX content | Implemented for feature and FAQ content | Extend JSON/MDX content separation when additional approved case material is supplied. |
| NFR-08 | Last two browser versions; Android/iOS | Not verified | Complete real-device/browser matrix testing. |
| NFR-09 | Free-tier hosting/forms/analytics/booking | Design target only | Verify current provider plans and commercial-use terms before choosing/deploying hosting and services. |

## Owner-dependent items (do not fabricate)

- Real app screenshots and approved looping demo video, recorded with demo data only.
- Official portfolio, Fintarg app, source repository and Raxwo company URLs.
- Formspree endpoint/inbox and Cloudflare Turnstile site/secret keys.
- Actual Cal.com event URL.
- Approved pricing, feature availability, testimonials/metrics (if any), and security wording.
- Legal entity/contact details, privacy processing/retention information and legal approval for Privacy and Terms.
- Approved Sinhala and Tamil translations, if those languages are to be published.

## Release verification still required

- Install from the committed lockfile and run lint, TypeScript and production build on the target Node.js runtime.
- Run `npm audit` and resolve reported dependency advisories in a separately tested dependency update. This handoff deliberately does not force a framework major-version upgrade.
- End-to-end test contact form success/failure, Turnstile rejection, honeypot and actual inbox delivery.
- Test Cal.com embed/direct link on desktop and mobile once configured.
- Complete keyboard, screen-reader, contrast, responsive and supported-browser checks.
- Run Lighthouse and meet the SRS performance thresholds.
- Confirm the selected free-tier host permits this commercial product-pitch use.

A code path is not marked as a live integration until its credentials are configured and its real end-to-end behavior is verified.
