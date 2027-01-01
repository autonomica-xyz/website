import type { Metadata } from "next"

/** Title, description, canonical and share card for one page. Relative URLs resolve against metadataBase in app/layout.tsx. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Autonomica · AI research lab" }]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Autonomica", type: "website", locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, creator: "@AutonomicaAI", images },
  }
}
