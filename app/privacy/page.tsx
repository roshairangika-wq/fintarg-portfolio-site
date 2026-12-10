import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy | Fintarg",
  description: "Draft privacy notice for the Fintarg portfolio website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <main className="subpage container legal-page">
      <div className="section-kicker">FINTARG / PRIVACY</div>
      <h1>Privacy, in<br /><em>plain language.</em></h1>
      <p className="subpage-lede">Privacy notice — publication draft. The website owner must confirm the controller details, providers, retention periods and applicable legal requirements before this notice is published as final.</p>
      <section>
        <h2>1. Who is responsible for your information?</h2>
        <p>This website is presented for Fintarg, a brand identified on this website as associated with Raxwo (Pvt) Ltd. The legal entity name, registered address and official privacy contact must be confirmed by the website owner before publication. In this draft, “Fintarg”, “we” and “us” refer to the team responsible for operating this website.</p>
        <h2>2. Information you choose to provide</h2>
        <p>If the contact form is enabled, we may receive your name, email address, area of interest, message and your confirmation that we may contact you. Please do not send passwords, payment-card details, account credentials, identity documents or personal financial records through this website.</p>
        <h2>3. Why we use that information</h2>
        <p>Information submitted through the form is intended to help us respond to your enquiry, arrange a product demonstration, follow up on a business request and protect the form against spam or misuse. The owner must confirm the final purposes and lawful basis before launch.</p>
        <h2>4. Service providers</h2>
        <p>When configured, Formspree is used to receive and route contact-form submissions, and Cloudflare Turnstile is used to help identify automated or abusive submissions. If a Cal.com booking link is enabled, Cal.com may process information you enter when booking. Optional Plausible analytics may be enabled by the site owner. These providers process information under their own terms and privacy notices; the owner must verify the exact account settings, processing terms and any international data transfers before enabling them.</p>
        <h2>5. Cookies, analytics and security technologies</h2>
        <p>Optional Plausible analytics is disabled unless an analytics domain is configured. If enabled, this website may send configured page and interaction events. Cloudflare Turnstile may load on the contact page when its public site key is configured. The owner must review the current provider documentation and confirm whether any consent or additional notice is required for the chosen configuration.</p>
        <h2>6. Sharing and retention</h2>
        <p>We do not intend to sell contact-form information. Information may be processed by the service providers described above or disclosed where required by applicable law. The owner must set and publish a specific retention period, confirm how provider-side copies are deleted, and document any other recipients before launch. Do not publish this draft until those details have been completed.</p>
        <h2>7. Your choices and rights</h2>
        <p>Depending on the laws that apply, you may have rights to request access to, correction of or deletion of personal information, or to object to or restrict certain processing. The owner must confirm the rights and procedures applicable to the website’s users and provide a monitored privacy contact address before publication.</p>
        <h2>8. Children</h2>
        <p>This website is not designed to solicit information from children. If the owner intends to serve children or collect their information, an appropriate age and privacy assessment and additional safeguards are required before launch.</p>
        <h2>9. External websites</h2>
        <p>Links to the Fintarg application, company website, repository and booking provider lead to separate services. Their operators’ privacy notices apply when you use those services.</p>
        <h2>10. Changes and contact</h2>
        <p>We may update this notice when the website or its services change. Before publication, the owner must add the effective date, confirmed legal entity and registered address, official privacy email, applicable retention schedule and a process for privacy requests.</p>
        <p><strong>Owner review required:</strong> This is a structured website privacy draft, not a statement that the company’s legal review or approval has been completed.</p>
      </section>
    </main>
  );
}
