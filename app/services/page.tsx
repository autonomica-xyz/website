import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, ChevronRight, Terminal } from "lucide-react"
import SiteNav from "@/components/site-nav"
import SiteFooter from "@/components/site-footer"
import { SectionLabel, StatusBadge } from "@/components/section-label"
import { SERVICE_LIST } from "@/lib/services-data"

export const metadata: Metadata = {
  title: "Enterprise AI Services — Sovereign AI, Agents & Applied Engineering - Autonomica",
  description:
    "Applied AI engineering, sovereign & confidential TEE AI deployments, and production autonomous agent systems for Swiss, UAE/GCC, and global enterprises.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Enterprise AI Services — Sovereign AI, Agents & Applied Engineering - Autonomica",
    description:
      "Applied AI engineering, sovereign & confidential TEE AI deployments, and production autonomous agent systems for Swiss, UAE/GCC, and global enterprises.",
    url: "https://autonomica.xyz/services",
    siteName: "Autonomica",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://autonomica.xyz/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Enterprise AI Services - Autonomica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise AI Services - Autonomica",
    description:
      "Sovereign & confidential AI deployments, production AI agent systems, and applied AI engineering for Swiss and UAE/GCC enterprises.",
    creator: "@AutonomicaAI",
    images: ["https://autonomica.xyz/og-image.jpg"],
  },
}

const servicesIndexJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://autonomica.xyz/services#webpage",
      url: "https://autonomica.xyz/services",
      name: "Enterprise AI Services — Autonomica",
      description:
        "Sovereign & confidential AI deployments, production autonomous agent systems, and applied AI engineering for Swiss, UAE/GCC, and global enterprises.",
      isPartOf: { "@id": "https://autonomica.xyz/#website" },
      about: { "@id": "https://autonomica.xyz/#organization" },
    },
    {
      "@type": "ItemList",
      "@id": "https://autonomica.xyz/services#list",
      name: "Autonomica Enterprise AI Services",
      itemListElement: SERVICE_LIST.map((service, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `https://autonomica.xyz${service.path}`,
        name: service.shortTitle,
        description: service.seoDescription,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://autonomica.xyz/services#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://autonomica.xyz/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://autonomica.xyz/services",
        },
      ],
    },
  ],
}

export default function ServicesIndexPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f0ece4] relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesIndexJsonLd) }}
      />

      {/* Dot grid background */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(180,255,57,0.05) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <SiteNav currentPage="services" />

      <main className="relative z-10">
        <section className="pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="container mx-auto max-w-[1180px] px-5">
            <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
              <a href="/" className="transition-colors hover:text-[#ece8df]">
                Home
              </a>
              <ChevronRight className="h-3 w-3 text-neutral-600" />
              <span className="text-lime-400">Services</span>
            </nav>

            <div className="mb-8">
              <StatusBadge active>Enterprise AI Engineering · Switzerland &amp; UAE/GCC</StatusBadge>
            </div>

            <div className="max-w-4xl">
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.98] tracking-[-0.01em] mb-8">
                Research-grade AI systems,
                <br />
                <em className="italic text-[#c8f542]">engineered for production.</em>
              </h1>
              <p className="text-neutral-300 text-lg md:text-xl leading-relaxed max-w-3xl mb-10">
                Autonomica is an AI research lab that operates its own autonomous agent fleets, self-hosted GPU queues, and local inference infrastructure. We bring those exact systems to Swiss, UAE/GCC, and global enterprise engineering and security teams—with full source-code ownership and zero SaaS lock-in.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:hello@autonomica.xyz?subject=Enterprise%20AI%20Services%20Inquiry"
                  className="inline-flex items-center gap-2 rounded bg-[#c8f542] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#0a0c08] transition-all hover:brightness-110"
                >
                  Request Technical Briefing
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="/services.md"
                  className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400 transition-colors hover:text-lime-400"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  Markdown
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent" />

        {/* Service Lines */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto max-w-[1180px] px-5">
            <SectionLabel number="01" label="Service Lines" />
            <div className="grid gap-6 lg:grid-cols-3">
              {SERVICE_LIST.map((service, idx) => (
                <Link
                  key={service.slug}
                  href={service.path}
                  className="group flex flex-col rounded-xl border border-white/[0.08] bg-white/[0.02] p-7 md:p-8 transition-colors hover:border-lime-400/40 hover:bg-white/[0.04]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-400">
                      0{idx + 1}
                    </span>
                    <ArrowRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-lime-400" />
                  </div>
                  <h2 className="font-display text-3xl text-[#f0ece4] leading-tight mb-4">
                    {service.shortTitle}
                  </h2>
                  <p className="text-sm md:text-[0.95rem] text-neutral-300 leading-relaxed mb-6">
                    {service.heroSubtitle}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5 border-t border-white/[0.06]">
                    {service.jurisdictionTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent" />

        {/* How We Differ */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto max-w-[1180px] px-5">
            <SectionLabel number="02" label="Why Autonomica" />
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-7">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-lime-400">
                  Lab-Tested Systems
                </div>
                <h3 className="font-display text-2xl mb-3">We run what we build</h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  From self-hosted GPU queues (<Link href="/sparehour" className="text-lime-400 hover:underline">Sparehour</Link>) and offline inference appliances (<a href="https://github.com/autonomica-xyz/llm-stick" target="_blank" rel="noopener noreferrer" className="text-lime-400 hover:underline">llm-stick</a>) to autonomous coding and ops fleets, our patterns are proven in daily operation.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-7">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-lime-400">
                  Zero Lock-In
                </div>
                <h3 className="font-display text-2xl mb-3">Full code &amp; infra ownership</h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Every deployment ships inside your cloud accounts, VPCs, or on-premises hardware as clean Terraform, TypeScript, Python, or Rust—never trapped behind a proprietary SaaS wrapper.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-7">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-lime-400">
                  Regional Precision
                </div>
                <h3 className="font-display text-2xl mb-3">Switzerland &amp; UAE/GCC ready</h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Built from day one for regulated organizations operating under Swiss FADP and UAE/GCC data-residency requirements, with hardware-attested TEE options where contractual privacy isn&apos;t enough.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
