import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, ArrowUpRight, Check, ChevronRight, ShieldCheck, Terminal } from "lucide-react"
import SiteNav from "@/components/site-nav"
import SiteFooter from "@/components/site-footer"
import { SectionLabel, StatusBadge } from "@/components/section-label"
import { SERVICE_LIST, type ServicePageData } from "@/lib/services-data"

export function buildServiceMetadata(service: ServicePageData): Metadata {
  const fullUrl = `https://autonomica.xyz${service.path}`
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: service.path },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: fullUrl,
      siteName: "Autonomica",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "https://autonomica.xyz/og-image.jpg",
          width: 1200,
          height: 630,
          alt: service.seoTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      creator: "@AutonomicaAI",
      images: ["https://autonomica.xyz/og-image.jpg"],
    },
  }
}

function buildServiceJsonLd(service: ServicePageData) {
  const fullUrl = `https://autonomica.xyz${service.path}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${fullUrl}#service`,
        name: service.shortTitle,
        serviceType: service.serviceType,
        description: service.seoDescription,
        url: fullUrl,
        provider: {
          "@id": "https://autonomica.xyz/#organization",
        },
        areaServed: service.areaServed.map((area) => ({
          "@type": "Place",
          name: area,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.shortTitle} Engagement Models`,
          itemListElement: service.engagementSection.models.map((model, idx) => ({
            "@type": "Offer",
            position: idx + 1,
            itemOffered: {
              "@type": "Service",
              name: model.name,
              description: `${model.duration} · ${model.fit}`,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${fullUrl}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${fullUrl}#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: service.shortTitle,
            item: fullUrl,
          },
        ],
      },
    ],
  }
}

export default function ServicePageTemplate({ service }: { service: ServicePageData }) {
  const contactHref = `mailto:hello@autonomica.xyz?subject=${encodeURIComponent(service.ctaSubject)}`
  const siblingServices = SERVICE_LIST.filter((item) => item.slug !== service.slug)
  const jsonLd = buildServiceJsonLd(service)

  return (
    <div className="min-h-screen bg-[#050505] text-[#f0ece4] relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
        {/* Hero */}
        <section className="pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="container mx-auto max-w-[1180px] px-5">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
              {/* plain link: static home page */}
              <a href="/" className="transition-colors hover:text-[#ece8df]">
                Home
              </a>
              <ChevronRight className="h-3 w-3 text-neutral-600" />
              <Link href="/services" className="transition-colors hover:text-[#ece8df]">
                Services
              </Link>
              <ChevronRight className="h-3 w-3 text-neutral-600" />
              <span className="text-lime-400">{service.navLabel}</span>
            </nav>

            <div className="mb-8">
              <StatusBadge active>{service.eyebrow}</StatusBadge>
            </div>

            <div className="max-w-4xl">
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.98] tracking-[-0.01em] mb-8">
                {service.heroTitleLine1}
                <br />
                <em className="italic text-[#c8f542]">{service.heroTitleAccent}</em>
              </h1>
              <p className="text-neutral-300 text-lg md:text-xl leading-relaxed max-w-3xl mb-10">
                {service.heroSubtitle}
              </p>

              {/* Capability / Jurisdiction tags */}
              <div className="flex flex-wrap gap-2.5 mb-10">
                {service.jurisdictionTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={contactHref}
                  className="inline-flex items-center gap-2 rounded bg-[#c8f542] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#0a0c08] transition-all hover:brightness-110"
                >
                  {service.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#architectures"
                  className="inline-flex items-center gap-2 rounded border border-white/[0.12] bg-white/[0.02] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#ece8df] transition-colors hover:border-lime-400/40 hover:bg-white/[0.04]"
                >
                  Inspect Architectures
                </a>
                <a
                  href={`${service.path}.md`}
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

        {/* Section 01: Problem / Failure Modes */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto max-w-[1180px] px-5">
            <SectionLabel number="01" label="The Problem" />
            <div className="grid gap-12 lg:grid-cols-12 mb-14">
              <div className="lg:col-span-5">
                <h2 className="font-display text-3xl md:text-5xl leading-[1.04]">
                  {service.contextSection.heading}
                  <br />
                  <em className="italic text-neutral-400">{service.contextSection.accent}</em>
                </h2>
              </div>
              <div className="lg:col-span-7 flex items-end">
                <p className="text-neutral-300 text-base md:text-lg leading-relaxed">
                  {service.contextSection.lead}
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {service.contextSection.failureModes.map((mode) => (
                <div
                  key={mode.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 md:p-7"
                >
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-lime-400/80">
                    {mode.label}
                  </div>
                  <h3 className="font-display text-2xl leading-snug mb-3 text-[#f0ece4]">
                    {mode.title}
                  </h3>
                  <p className="text-neutral-300 text-[0.95rem] leading-relaxed">
                    {mode.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent" />

        {/* Section 02: Reference Architectures */}
        <section id="architectures" className="py-24 md:py-32">
          <div className="container mx-auto max-w-[1180px] px-5">
            <SectionLabel number="02" label="Technical Architecture" />
            <div className="max-w-3xl mb-16">
              <h2 className="font-display text-3xl md:text-5xl leading-[1.04] mb-5">
                {service.architectureSection.heading}
                <br />
                <em className="italic text-neutral-400">{service.architectureSection.accent}</em>
              </h2>
              <p className="text-neutral-300 text-base md:text-lg leading-relaxed">
                {service.architectureSection.intro}
              </p>
            </div>

            <div className="space-y-8">
              {service.architectureSection.patterns.map((pattern) => (
                <article
                  key={pattern.code}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 md:p-9"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="rounded border border-lime-400/25 bg-lime-400/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-lime-400">
                      {pattern.code}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl text-[#f0ece4]">
                      {pattern.title}
                    </h3>
                  </div>

                  <p className="text-neutral-300 text-base leading-relaxed max-w-3xl mb-6">
                    {pattern.summary}
                  </p>

                  {/* Monospace Architecture Flow */}
                  <div className="mb-7 overflow-x-auto rounded-lg border border-white/[0.07] bg-[#0a0b0d] p-4 md:p-5">
                    <pre className="font-mono text-xs md:text-[13px] leading-relaxed text-[#d9e5c0]">
                      {pattern.diagram.join("\n")}
                    </pre>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
                        Stack & Implementation
                      </div>
                      <ul className="space-y-2.5">
                        {pattern.specs.map((spec) => (
                          <li key={spec} className="flex items-start gap-2.5 text-sm text-neutral-300 leading-relaxed">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-500" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-lime-400/90">
                        Operational Guarantees
                      </div>
                      <ul className="space-y-2.5">
                        {pattern.guarantees.map((guarantee) => (
                          <li key={guarantee} className="flex items-start gap-2.5 text-sm text-neutral-200 leading-relaxed">
                            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                            <span>{guarantee}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent" />

        {/* Section 03: Matrix (Jurisdictions / Domains / Production Bar) */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto max-w-[1180px] px-5">
            <SectionLabel number="03" label={service.matrixSection.label} />
            <div className="max-w-3xl mb-14">
              <h2 className="font-display text-3xl md:text-5xl leading-[1.04] mb-5">
                {service.matrixSection.heading}
                <br />
                <em className="italic text-neutral-400">{service.matrixSection.accent}</em>
              </h2>
              <p className="text-neutral-300 text-base md:text-lg leading-relaxed">
                {service.matrixSection.intro}
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-white/[0.02]">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.03]">
                    {service.matrixSection.columns.map((col) => (
                      <th
                        key={col}
                        className="px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-lime-400"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {service.matrixSection.rows.map((row) => (
                    <tr key={row.category} className="align-top transition-colors hover:bg-white/[0.02]">
                      <td className="px-6 py-5 font-mono text-xs font-medium text-[#f0ece4] w-[24%]">
                        {row.category}
                      </td>
                      <td className="px-6 py-5 text-sm text-neutral-300 leading-relaxed w-[36%]">
                        {row.scope}
                      </td>
                      <td className="px-6 py-5 text-sm text-neutral-200 leading-relaxed w-[40%]">
                        {row.controls}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {service.matrixSection.footnote && (
              <p className="mt-5 font-mono text-xs text-neutral-400 leading-relaxed">
                {service.matrixSection.footnote}
              </p>
            )}
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent" />

        {/* Section 04: Verified Public Proof Points */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto max-w-[1180px] px-5">
            <SectionLabel number="04" label="Open-Source Proof" />
            <div className="max-w-3xl mb-14">
              <h2 className="font-display text-3xl md:text-5xl leading-[1.04] mb-5">
                {service.proofSection.heading}
                <br />
                <em className="italic text-neutral-400">{service.proofSection.accent}</em>
              </h2>
              <p className="text-neutral-300 text-base md:text-lg leading-relaxed">
                {service.proofSection.intro}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {service.proofSection.items.map((item) => {
                const cardInner = (
                  <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-lime-400/35 hover:bg-white/[0.04]">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-400/80">
                          {item.kind}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-neutral-400" />
                      </div>
                      <h3 className="font-display text-2xl text-[#f0ece4] mb-3">
                        {item.name}
                      </h3>
                      <p className="text-sm text-neutral-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )

                return item.external ? (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {cardInner}
                  </a>
                ) : (
                  <Link key={item.name} href={item.href} className="block h-full">
                    {cardInner}
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent" />

        {/* Section 05: Engagement Models */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto max-w-[1180px] px-5">
            <SectionLabel number="05" label="Engagement Models" />
            <div className="max-w-3xl mb-14">
              <h2 className="font-display text-3xl md:text-5xl leading-[1.04] mb-5">
                {service.engagementSection.heading}
                <br />
                <em className="italic text-neutral-400">{service.engagementSection.accent}</em>
              </h2>
              <p className="text-neutral-300 text-base md:text-lg leading-relaxed">
                {service.engagementSection.intro}
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {service.engagementSection.models.map((model) => (
                <div
                  key={model.code}
                  className="flex flex-col rounded-xl border border-white/[0.08] bg-white/[0.02] p-7"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime-400">
                      {model.code}
                    </span>
                    <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-neutral-300">
                      {model.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-[#f0ece4] leading-snug mb-3">
                    {model.name}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                    {model.fit}
                  </p>
                  <div className="mt-auto border-t border-white/[0.06] pt-5">
                    <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                      Deliverables
                    </div>
                    <ul className="space-y-2.5">
                      {model.deliverables.map((deliverable) => (
                        <li key={deliverable} className="flex items-start gap-2.5 text-sm text-neutral-200 leading-relaxed">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent" />

        {/* Section 06: FAQs */}
        <section id="faq" className="py-24 md:py-32">
          <div className="container mx-auto max-w-[1180px] px-5">
            <SectionLabel number="06" label="Technical FAQ" />
            <div className="max-w-3xl mb-14">
              <h2 className="font-display text-3xl md:text-5xl leading-[1.04]">
                Frequently asked
                <br />
                <em className="italic text-neutral-400">questions.</em>
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {service.faqs.map((faq, idx) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 md:p-7"
                >
                  <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-lime-400/70">
                    Q{String(idx + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display text-xl md:text-2xl text-[#f0ece4] leading-snug mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-sm md:text-[0.95rem] text-neutral-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent" />

        {/* Related Services Cross-Links */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto max-w-[1180px] px-5">
            <div className="mb-8 flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                Related Enterprise Services
              </span>
              <Link
                href="/services"
                className="font-mono text-xs uppercase tracking-[0.14em] text-lime-400 hover:underline"
              >
                All Services →
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {siblingServices.map((sibling) => (
                <Link
                  key={sibling.slug}
                  href={sibling.path}
                  className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-lime-400/35 hover:bg-white/[0.04]"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-400/80">
                      {sibling.eyebrow}
                    </span>
                    <ArrowRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-lime-400" />
                  </div>
                  <h3 className="font-display text-2xl text-[#f0ece4] mb-2">
                    {sibling.shortTitle}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {sibling.seoDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent" />

        {/* Bottom Contact CTA */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto max-w-[1180px] px-5">
            <div className="rounded-2xl border border-lime-400/20 bg-lime-400/[0.03] p-8 md:p-14 text-center">
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-lime-400">
                Direct Engineering Contact · Switzerland &amp; UAE/GCC
              </div>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.04] mb-5">
                Ready to scope your
                <br />
                <em className="italic text-[#c8f542]">production deployment?</em>
              </h2>
              <p className="mx-auto max-w-2xl text-neutral-300 text-base md:text-lg leading-relaxed mb-9">
                Send a short summary of your target workload, data-residency jurisdiction, and timeline. You will speak directly with the engineers who build and deploy these systems—not a sales script.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={contactHref}
                  className="inline-flex items-center gap-2 rounded bg-[#c8f542] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#0a0c08] transition-all hover:brightness-110"
                >
                  {service.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="mailto:hello@autonomica.xyz"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-300 underline decoration-white/25 underline-offset-4 hover:text-lime-400"
                >
                  hello@autonomica.xyz
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
