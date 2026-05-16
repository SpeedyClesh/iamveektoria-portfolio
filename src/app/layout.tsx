import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victoria Enebeli | Web3 Educator, KOL & Founder",
  description:
    "Victoria Enebeli (iamveektoria_) — Web3 Educator, KOL, Career Coach & Founder of Growth In Web3 and Base TV. Helping SMMs, CMs & Marketers win in Web3.",
  keywords: [
    "Victoria Enebeli",
    "iamveektoria",
    "Web3 Educator",
    "Base blockchain",
    "Growth in Web3",
    "Base TV",
    "DeFi",
    "Polygon",
    "Web3 KOL",
    "blockchain educator",
    "crypto career coach",
  ],
  authors: [{ name: "Victoria Enebeli" }],
  creator: "Victoria Enebeli",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://iamveektoria.vercel.app",
    title: "Victoria Enebeli | Web3 Educator, KOL & Founder",
    description:
      "Web3 Educator, KOL & Founder helping SMMs, CMs & Marketers get paid in Web3.",
    siteName: "Victoria Enebeli",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Victoria Enebeli — Web3 Educator & Founder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Victoria Enebeli | Web3 Educator, KOL & Founder",
    description:
      "Web3 Educator, KOL & Founder helping SMMs, CMs & Marketers get paid in Web3.",
    creator: "@iamveektoria_",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-ink text-text-primary font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
