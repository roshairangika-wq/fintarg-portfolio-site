import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms | Fintarg",
  description: "Draft terms for using the Fintarg portfolio website.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <main className="subpage container legal-page">
      <div className="section-kicker">FINTARG / TERMS</div>
      <h1>Clear terms.<br /><em>Before you begin.</em></h1>
      <p className="subpage-lede">Website terms — publication draft. These terms require review and approval by the website owner before they are treated as binding or published as final.</p>
      <section>
        <h2>1. About this website</h2>
        <p>This website provides general information about Fintarg and allows visitors to enquire about the product or request a demonstration. The website is not itself the Fintarg application. The owner must confirm the contracting legal entity and its official contact details before publication.</p>
        <h2>2. No financial or professional advice</h2>
        <p>Content on this website is provided for general information only. It is not financial, investment, accounting, tax or legal advice, and it should not be relied on as a substitute for advice based on your circumstances. A calculator, illustration or example does not predict or guarantee an outcome.</p>
        <h2>3. Product information and availability</h2>
        <p>Product descriptions, sample screens, feature lists and roadmap material are illustrative and may change. Unless expressly confirmed in a separate written agreement, nothing on this website is a promise that a particular feature, integration, release date or service level is available. Illustrative balances and charts are not real customer records.</p>
        <h2>4. Acceptable use</h2>
        <p>You must not use this website unlawfully, attempt to gain unauthorised access, interfere with its operation, introduce malicious code, misuse the contact form or submit information you are not authorised to share.</p>
        <h2>5. Intellectual property</h2>
        <p>Unless a page states otherwise, the website’s original branding, text, design and materials are owned by or used with permission by the relevant rights holder. You may view and share links to public pages for personal and informational purposes. Do not copy, modify or commercially exploit website materials without permission or another applicable legal right.</p>
        <h2>6. Third-party services and links</h2>
        <p>This website may link to or embed services operated by third parties, including the Fintarg application, Formspree, Cloudflare, Cal.com, analytics providers and the company website. Those services are governed by their own terms. We are not responsible for services outside our control; the owner must review any additional terms required for embedded services before enabling them.</p>
        <h2>7. Website availability and liability</h2>
        <p>We aim to keep the website accurate and available but do not guarantee uninterrupted access or that every item of information is complete or current. The final wording on warranties, exclusions, limitations of liability and mandatory consumer rights must be reviewed and approved by the company’s legal adviser. No exclusion in these terms is intended to remove a right that cannot lawfully be excluded.</p>
        <h2>8. Changes to these terms</h2>
        <p>These terms may be updated when the website or its services change. The owner should display the effective date and communicate material changes where required.</p>
        <h2>9. Governing law and disputes</h2>
        <p>The governing law, courts or dispute-resolution process have not been supplied in the project materials. The company must select and approve the applicable wording with its legal adviser before publication. No governing-law jurisdiction is assumed in this draft.</p>
        <h2>10. Contact</h2>
        <p>Before publication, add the confirmed legal entity name, registered address and official contact email for questions about these terms.</p>
        <p><strong>Owner review required:</strong> This is a website-terms draft and does not represent legal approval by Raxwo (Pvt) Ltd.</p>
      </section>
    </main>
  );
}
