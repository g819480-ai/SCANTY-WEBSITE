
import type { Metadata } from "next";
import "./globals.css";
import InteractiveEffects from "./components/InteractiveEffects";

const siteUrl = "https://scanty-website.enzonic.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "SCANTY | Technology, Innovation & Digital Solutions",
    template: "%s | SCANTY",
  },

  description:
    "SCANTY is an independent technology brand building software, websites, AI platforms, digital products and innovative technology solutions.",

  applicationName: "SCANTY",

  keywords: [
    "SCANTY",
    "SCANTY Technology",
    "SCANTY Ghana",
    "SCANTY HOST",
    "SCANTY AI",
    "SCANTY CUT",
    "SCANTY RACE",
    "SCANTY MARKET",
    "Website Development Ghana",
    "Software Development Ghana",
    "Digital Solutions",
  ],

  verification: {
    google: "qVgpmBh860yB0FLNeBwK_uUQu6pQQC3gw-YH-6o1nog",
  },

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    title: "SCANTY | Ideas Into Digital Reality",
    description:
      "Discover SCANTY's technology products, software, websites and digital solutions.",
    url: siteUrl,
    siteName: "SCANTY",
    type: "website",
    locale: "en_GH",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "SCANTY",
      url: siteUrl,
      description:
        "An independent technology brand creating software, digital products, websites and technology solutions.",
      email: "g819480@gmail.com",
      telephone: "+233538573022",
      areaServed: {
        "@type": "Country",
        name: "Ghana",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+233201609372",
          contactType: "WhatsApp",
          url: "https://wa.me/233201609372",
          availableLanguage: ["English"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+233538573022",
          contactType: "customer support",
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "SCANTY",
      url: siteUrl,
      description:
        "Official website of SCANTY, featuring technology projects, digital products and development services.",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <InteractiveEffects />
        {children}
      </body>
    </html>
  );
}
