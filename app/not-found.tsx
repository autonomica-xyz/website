import SitePage from "@/components/site-page"

export const metadata = { title: "Page not found · Autonomica" }

export default function NotFound() {
  return (
    <SitePage light>
      <section className="paper light">
        <div className="wrap mission">
          <p className="label">404</p>
          <h1>Nothing <em>here.</em></h1>
          <p>This page doesn’t exist, or it has moved.</p>
          <div className="ctas">
            <a className="btn primary" href="/">Go to the home page</a>
            <a className="btn" href="/blog">Read the blog</a>
          </div>
        </div>
        <canvas className="edge" aria-hidden="true" />
      </section>
    </SitePage>
  )
}
