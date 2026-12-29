import Link from "next/link"

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.04] py-12">
      <div className="container mx-auto max-w-[1180px] px-5">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8f542] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#c8f542]" />
            </span>
            <span className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-[#b4bac4]">
              Autonomica
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {/* plain links: the home page is a static file, so next/link would prefetch a 404 */}
            <a
              href="/#mission"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Mission
            </a>
            <a
              href="/#research"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Research
            </a>
            <Link
              href="mailto:hello@autonomica.xyz"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Contact
            </Link>
            <Link
              href="/services"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Services
            </Link>
            <Link
              href="/services/sovereign-ai"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Sovereign AI
            </Link>
            <Link
              href="/services/ai-agents"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              AI Agents
            </Link>
            <Link
              href="/services/applied-ai-engineering"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Applied AI
            </Link>
            <Link
              href="/blog"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Blog
            </Link>
            <Link
              href="/sparehour"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Sparehour
            </Link>
            <Link
              href="/hench"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Hench
            </Link>
            <Link
              href="https://github.com/autonomica-xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              Code
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="https://x.com/AutonomicaAI"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </Link>
            <Link
              href="https://github.com/autonomica-xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b4bac4] transition-colors hover:text-[#ece8df]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="mt-8 border-t border-white/[0.04] pt-6 text-center">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#b4bac4]/80">
            &copy; {new Date().getFullYear()} Autonomica · Experiment operational
          </span>
        </div>
      </div>
    </footer>
  )
}
