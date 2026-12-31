import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CookieConsent from "@/components/cookie-consent";
import { site } from "@/content/site";
import { RevealScript } from "@/components/site/reveal-script";

// Fonts are stored in ./fonts so a build never depends on Google Fonts. Both use the SIL Open Font License.
// Body, navigation, buttons and small headings.
const plex = localFont({ src: "./fonts/ibm-plex-sans-latin.woff2", weight: "400 600", variable: "--font-plex", display: "swap" });
// Slab serif for large headings only.
const arvo = localFont({
  src: [
    { path: "./fonts/arvo-latin-400.woff2", weight: "400" },
    { path: "./fonts/arvo-latin-700.woff2", weight: "700" },
  ],
  variable: "--font-arvo",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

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
