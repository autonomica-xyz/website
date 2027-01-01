import type { ReactNode } from "react"

const GITHUB = "https://github.com/autonomica-xyz"

/** Header and footer shared by every app route; public/home.html and public/support.html carry the same markup. */
export default function SitePage({ light, children }: { light?: boolean; children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={light ? "top light" : "top"}>
        <div className="wrap">
          <a className="logo" href="/"><i />Autonomica</a>
          <nav className="nav" aria-label="Main">
            <a href="/#products">Products</a>
            <a href="/#research">Research</a>
            <a href="/blog">Blog</a>
            <a href={GITHUB}>GitHub</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer>
        <div className="wrap">
          <p className="sign" aria-hidden="true"><i />Autonomica</p>
          <div className="foot">
            <p>© Autonomica · AI research lab</p>
            <nav aria-label="Footer">
              <a href="/hench">Hench</a>
              <a href="/sparehour">Sparehour</a>
              <a href="/mission">Mission</a>
              <a href="/systems">Systems</a>
              <a href="/blog">Blog</a>
              <a href="/support">Support</a>
              <a href="mailto:hello@autonomica.xyz">Email</a>
              <a href={GITHUB}>GitHub</a>
              <a href="https://x.com/AutonomicaAI">X</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  )
}
