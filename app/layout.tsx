
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://scanty-website.enzonic.dev"),

  title: {
    default: "SCANTY | Technology, Innovation & Digital Solutions",
    template: "%s | SCANTY",
  },

  description:
    "SCANTY creates innovative digital products, software, websites, AI platforms and technology solutions.",

  applicationName: "SCANTY",

  keywords: [
    "SCANTY",
    "SCANTY technology",
    "SCANTY HOST",
    "SCANTY AI",
    "SCANTY CUT",
    "SCANTY RACE",
    "SCANTY MARKET",
    "website development",
    "software development",
    "digital innovation",
  ],

  verification: {
    google: "qVgpmBh860yB0FLNeBwK_uUQu6pQQC3gw-YH-6o1nog",
  },

  openGraph: {
    title: "SCANTY | Ideas Into Digital Reality",
    description:
      "Discover SCANTY technology projects, digital products, software and website development services.",
    url: "https://scanty-website.enzonic.dev",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
