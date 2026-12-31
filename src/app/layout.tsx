import type { Metadata, Viewport } from "next";
import { Arvo, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CookieConsent from "@/components/cookie-consent";
import { site } from "@/content/site";
import { RevealScript } from "@/components/site/reveal-script";

// Body, navigation, buttons and small headings.
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex", display: "swap" });
// Slab serif for large headings only.
const arvo = Arvo({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-arvo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "InfiniCity Labs | AI road and traffic data for agencies",
    template: "%s · InfiniCity Labs",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "InfiniCity Labs" }],
  },
  twitter: { card: "summary_large_image", creator: "@InfiniCityLabs" },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-icon.png" },
};

export const viewport: Viewport = { themeColor: "#12151b" };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  alternateName: ["InfiniCity", "Infinicity Labs"],
  knowsAbout: ["Pavement condition assessment", "Roadway asset inventory", "Turning movement counts", "Traffic data collection", "Traffic management", "Computer vision"],
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.png`,
  description: site.description,
  email: site.email,
  sameAs: site.social.map((s) => s.href),
};

const siteJsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: site.name, alternateName: "InfiniCity", url: site.url };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plex.variable} ${arvo.variable}`} suppressHydrationWarning>
      <head>
        <RevealScript />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([orgJsonLd, siteJsonLd]) }} />
        <SiteHeader />
        <main id="main" className="pt-20">
          {children}
        </main>
        <SiteFooter />
        <CookieConsent />
      </body>
    </html>
  );
}
