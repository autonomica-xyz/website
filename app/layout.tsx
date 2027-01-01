import type React from "react"
import type { Metadata } from "next"
import { Instrument_Serif, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ToastProvider } from "@/components/toast-provider"
import GoogleAnalytics from "@/components/google-analytics"
import Script from "next/script"
import { Suspense } from "react"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://autonomica.xyz"),
  title: "Autonomica · AI research lab",
  description:
    "Autonomica is an AI research lab. What happens when agents become fully autonomous? We don’t know yet, but we plan to find out.",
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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
          <ToastProvider />
          <Suspense fallback={null}>
            <GoogleAnalytics />
          </Suspense>
        </ThemeProvider>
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
