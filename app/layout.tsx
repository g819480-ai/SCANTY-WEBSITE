import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://scanty-website.vercel.app"),
  title: {
    default: "SCANTY | Technology, Innovation & Digital Solutions",
    template: "%s | SCANTY",
  },
  description:
    "SCANTY builds digital products, software, websites and technology solutions designed to move ideas forward.",
  applicationName: "SCANTY",
  keywords: [
    "SCANTY",
    "SCANTY technology",
    "website development",
    "software development",
    "digital solutions",
    "web applications",
  ],
  openGraph: {
    title: "SCANTY | Ideas Into Digital Reality",
    description:
      "Explore SCANTY products, technology projects and digital solutions.",
    siteName: "SCANTY",
    type: "website",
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
