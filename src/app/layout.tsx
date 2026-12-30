import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { BLOCK_MOBILE, SITE_LINKS } from "@/lib/constants";
import { MobileBlockOverlay } from "@/components/layout/MobileBlockOverlay";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://aggregator.starlighthotels.in";

const SEO_TITLE = "List Your Hotel Online in India | Starlight Hotels";
const SEO_DESCRIPTION =
  "List your hotel, resort or homestay with Starlight. Online bookings, inventory and channel management. Guests pay at your hotel.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Starlight Hotels",
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: SITE_URL,
    siteName: "Starlight Hotels",
    type: "website",
    images: [
      {
        url: "/starlight-logo.png",
        width: 512,
        height: 512,
        alt: "Starlight Hotels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/starlight-logo.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Starlight Hotels",
  url: SITE_URL,
  sameAs: [SITE_LINKS.contact.websiteHref],
  logo: `${SITE_URL}/starlight-logo.png`,
  email: SITE_LINKS.contact.email,
  telephone: SITE_LINKS.contact.phones.map((p) => p.display),
  contactPoint: SITE_LINKS.contact.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.display,
    contactType: "customer support",
    name: p.name,
    email: SITE_LINKS.contact.email,
    url: SITE_LINKS.contact.websiteHref,
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-block-mobile={BLOCK_MOBILE ? "true" : undefined}
      className={`${cormorantGaramond.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#07080B] text-[#F7F4EE]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {BLOCK_MOBILE && <MobileBlockOverlay />}
        <div className="desktop-only-page-shell min-h-full flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
