import type { Metadata } from "next";
import "./globals.css";
import { SiteProvider } from "./site-provider";
import { Header, Footer } from "../components/site-chrome";
import { AnalyticsEvents } from "../components/analytics";
import Script from "next/script";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const companyUrl = process.env.NEXT_PUBLIC_COMPANY_URL?.trim();
const appUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();
const companyId = companyUrl ? `${companyUrl.replace(/\/$/, "")}/#organization` : undefined;

let metadataBase: URL | undefined;
try {
  if (configuredSiteUrl) metadataBase = new URL(configuredSiteUrl);
} catch {
  metadataBase = undefined;
}

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Fintarg — A clearer picture of your money",
    template: "%s | Fintarg",
  },
  description: "A personal finance and life-management platform built for Sri Lanka.",
  applicationName: "Fintarg",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  keywords: ["Fintarg", "personal finance", "cashflow", "savings goals", "small business", "Sri Lanka"],
  openGraph: {
    title: "Fintarg — A clearer picture of your money",
    description: "A calmer way to stay in control of your money.",
    type: "website",
    siteName: "Fintarg",
    locale: "en_LK",
    ...(configuredSiteUrl ? { url: configuredSiteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Fintarg",
    description: "A calmer way to stay in control of your money.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", ...(companyId ? { "@id": companyId } : {}), name: "Raxwo (Pvt) Ltd", ...(companyUrl ? { url: companyUrl } : {}) },
      { "@type": "WebSite", name: "Fintarg", ...(configuredSiteUrl ? { url: configuredSiteUrl } : {}) },
      {
        "@type": "SoftwareApplication",
        name: "Fintarg",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        description: "A personal finance and life-management platform for Sri Lankan individuals and small businesses.",
        ...(companyId ? { publisher: { "@id": companyId } } : {}),
        ...(appUrl ? { url: appUrl } : {}),
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ? (
          <Script defer data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
        ) : null}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <SiteProvider>
          <AnalyticsEvents />
          <Header />
          <div id="main-content">{children}</div>
          <Footer />
        </SiteProvider>
      </body>
    </html>
  );
}
