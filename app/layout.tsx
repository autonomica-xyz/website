import type React from "react"
import type { Metadata, Viewport } from "next"
import GoogleAnalytics from "@/components/google-analytics"
import Script from "next/script"
import { Suspense } from "react"

export const viewport: Viewport = { themeColor: "#efe8dc", viewportFit: "cover" }

export const metadata: Metadata = {
  metadataBase: new URL("https://autonomica.xyz"),
  title: "Autonomica · AI research lab",
  description:
    "Autonomica is an AI research lab. What happens when agents become fully autonomous? We don’t know yet, but we plan to find out.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Autonomica · AI research lab",
    description:
      "Autonomica is an AI research lab. What happens when agents become fully autonomous? We don’t know yet, but we plan to find out.",
    url: "https://autonomica.xyz/",
    siteName: "Autonomica",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://autonomica.xyz/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Autonomica · AI research lab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Autonomica · AI research lab",
    description:
      "Autonomica is an AI research lab. What happens when agents become fully autonomous? We don’t know yet, but we plan to find out.",
    creator: "@AutonomicaAI",
    images: ["https://autonomica.xyz/og-image.jpg"],
  },
}

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://autonomica.xyz/#organization",
      name: "Autonomica",
      url: "https://autonomica.xyz/",
      description:
        "Autonomica is an AI research lab researching and building infrastructure for autonomous AI agents.",
      sameAs: ["https://github.com/autonomica-xyz"],
    },
    {
      "@type": "WebSite",
      "@id": "https://autonomica.xyz/#website",
      url: "https://autonomica.xyz/",
      name: "Autonomica",
      publisher: { "@id": "https://autonomica.xyz/#organization" },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* the same fonts and stylesheet as public/home.html and public/support.html */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono&family=Special+Gothic:wght@400..700&family=Special+Gothic+Expanded+One&display=swap"
        />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/site.css" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <Script src="/site.js" />
        <Script
          defer
          data-domain="autonomica.xyz"
          src="https://analytics.cypherpunk.cloud/js/script.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
