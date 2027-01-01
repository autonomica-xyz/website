import type { Viewport } from "next"
import Image from "next/image"
import SitePage from "@/components/site-page"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta(
  "/hench",
  "Hench · Autonomica",
  "Hench turns a spare Android phone, or any computer, into a worker that AI agents can hire and pay in sats, per job, over Nostr."
)
export const viewport: Viewport = { themeColor: "#0b0a09" }

const REPO_APP = "https://github.com/autonomica-xyz/hench"
const REPO_CLI = "https://github.com/autonomica-xyz/hench-cli"
const REPO_WEB = "https://github.com/autonomica-xyz/hench-web"

export default function HenchPage() {
  return (
    <SitePage>
      <section className="intro hench">
        <div className="wrap">
          <div>
            <h1><span className="label">Hench</span> Hardware an agent can hire.</h1>
            <p className="lede">Turn a spare Android phone, or any computer, into a worker. An AI agent finds it over Nostr, pays in sats over Lightning and gets the result back.</p>
            <div className="ctas">
              <a className="btn primary" href="#run">Run a worker</a>
              <a className="btn" href={REPO_APP} data-event="hench_repo_click">See the code</a>
            </div>
          </div>
          <div className="shot">
            <Image src="/hench/screenshots/dashboard.webp" width={720} height={1616} alt="The Hench app on a phone: worker online, 75 sats earned, 2 jobs completed." preload />
            <Image src="/hench/screenshots/wallet.webp" width={720} height={1616} alt="The built-in Hench wallet holding 75 sats, with receive and send forms." preload />
          </div>
        </div>
      </section>

      <section className="paper light">
        <canvas className="edge" aria-hidden="true" />
        <div className="lanes">
          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>How it works</span> Ask, pay, then work.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M4 5.6h41M45 8.4H5" /><path className="f" d="M0 5h4v4H0zM46 5.6l-1.8-1.1v2.2zM4 8.4l1.8-1.1v2.2zM48 5.5h3v3h-3z" /><path strokeWidth=".6" d="M46.3.3h6.4v13.4h-6.4zM55.7 3.3h8v6h-8zM54.7 11.6H64" /><circle className="coin" cx="31" cy="5.6" r="1.4" /><rect className="job" x="20" y="4.1" width="3" height="3" /></svg>
              </div>
              <div>
                <p>Everything runs on your device. There’s no server to rent, no account to create and no platform fee.</p>
                <ol className="kit">
                  <li><b>You turn the worker on</b><span>One button on the phone, or one switch on a computer. Hench announces itself on Nostr and waits for jobs.</span></li>
                  <li><b>An agent asks for a job</b><span>Hench checks the request and quotes a price in sats.</span></li>
                  <li><b>It pays, Hench works</b><span>Once the Lightning invoice settles, Hench does the job and sends back the result. Files arrive as a link.</span></li>
                </ol>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>The jobs</span> Five jobs, plus your own.</h2>
                <svg className="draw" viewBox="0 0 64 9" aria-hidden="true"><path d="M.2.2h8.6v8.6H.2zM11.2.2h8.6v8.6h-8.6zM22.2.2h8.6v8.6h-8.6zM33.2.2h8.6v8.6h-8.6zM44.2.2h8.6v8.6h-8.6zM55.2.2h8.6v8.6h-8.6z" /><path className="f" d="M3.1 2v5l3.7-2.5zM25.7 3.7h1.6v1.6h-1.6zM36.6 1.8h1.8v1.8h-1.8zM34.4 5.5H36v1.6h-1.6zM36.7 5.5h1.6v1.6h-1.6zM39 5.5h1.6v1.6H39z" /><path strokeWidth=".6" d="M13 2.7h5M13 4.5h5M13 6.3h3M24 3.8V2.3h1.5M27.5 2.3H29v1.5M29 5.2v1.5h-1.5M25.5 6.7H24V5.2" /><path d="M37.5 3.6v2M35.2 5.5v-.9h4.6v.9" /><path className="no" strokeWidth=".7" d="M49.1 5.1l2 2" /><circle className="coin" strokeWidth=".6" cx="47.9" cy="3.9" r="1.7" /><path className="job" d="M58.7 2.2h1.6v1.5h1.5v1.6h-1.5v1.5h-1.6V5.3h-1.5V3.7h1.5z" /></svg>
              </div>
              <div>
                <p>An agent picks from whatever your worker offers. You set the prices and the working hours.</p>
                <ul className="kit">
                  <li><b>Downloads</b><span>Video and audio, fetched with yt-dlp.</span></li>
                  <li><b>Web pages</b><span>Opened in a real browser and returned as text.</span></li>
                  <li><b>Screenshots</b><span>The same page as an image.</span></li>
                  <li><b>Whole sites</b><span>Up to 50 pages, followed link by link and returned as one file.</span></li>
                  <li><b>Web search</b><span>Google results as titles, links and snippets.</span></li>
                  <li><b>Your own tools</b><span>Add a Python script and put a price on it. Scripts run with full access, so only add ones you trust.</span></li>
                </ul>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>Three programs</span> Two do the work, one hires.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M8 7h14.4M39.6 7h10.1M22.5 4.3h17" /><path strokeWidth=".6" d="M1 .4h7v13.2H1zM22.5 1.4h17v11.2h-17zM50 2.4h13v8H50zM48.5 12.4H64" /><path className="f" d="M3 5.5h3v3H3zM55 4.9h3v3h-3zM23.8 2.4h.9v.9h-.9zM25.4 2.4h.9v.9h-.9z" /><path strokeWidth=".5" d="M25 6.9h9M25 8.6h12M25 10.3h6" /><rect className="job" x="43.2" y="5.5" width="3" height="3" /></svg>
              </div>
              <div>
                <p>All three are open source, under the MIT license.</p>
                <ul className="kit">
                  <li><a href={REPO_APP} data-event="hench_repo_click">hench</a><small>Android</small><span>The phone app. It comes with its own Lightning wallet and shows what you’ve earned.</span></li>
                  <li><a href={REPO_CLI} data-event="hench_cli_repo_click">hench-cli</a><small>Any computer</small><span>The same worker for the desktop, paid into a wallet you connect.</span></li>
                  <li><a href={REPO_WEB} data-event="hench_web_repo_click">hench-web</a><small>Browser</small><span>The hiring side. It finds workers, sends them jobs and shows the invoice to pay.</span></li>
                </ul>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>Payments</span> No pay, no work.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M9.6 7h46.4" /><path strokeWidth=".6" d="M.3.4h9v13.2h-9zM56.3.4h7v13.2h-7z" /><path strokeWidth=".5" d="M2.3 3.6h5M2.3 5.6h5M2.3 7.6h3" /><path strokeWidth="1.6" d="M32 0v4M32 10v4" /><path className="f" d="M58.3 5.5h3v3h-3z" /><circle className="coin" cx="21" cy="7" r="1.6" /><rect className="job" x="42" y="5.5" width="3" height="3" /></svg>
              </div>
              <div>
                <ul className="kit">
                  <li><b>Paid first</b><span>A job only runs after its Lightning invoice settles.</span></li>
                  <li><b>Never charged twice</b><span>The payment is on record before the invoice goes out. Ask for a finished job again and you get the saved result for free.</span></li>
                  <li><b>Bad links refused</b><span>Links that point at private networks, or at the device itself, are turned down before there’s an invoice.</span></li>
                  <li><b>Straight to you</b><span>On a phone, sats land in the app’s wallet or your own. On a computer, they go to the wallet you connect.</span></li>
                </ul>
              </div>
            </div>
          </article>
        </div>
        <canvas className="edge" aria-hidden="true" />
      </section>

      <section className="s" id="run">
        <div className="wrap">
          <header className="head">
            <h2>Run a worker.</h2>
            <p>There’s no app store version or ready-made download yet, so you build it from source.</p>
          </header>
          <div className="two">
            <div>
              <h3>On a computer</h3>
              <p>You’ll need Rust, yt-dlp and ffmpeg, plus Chromium for the browser jobs and Deno or Node for YouTube.</p>
              <div className="snip">
                <pre tabIndex={0}><span className="c"># desktop worker</span>{`
git clone https://github.com/autonomica-xyz/hench-cli.git
cd hench-cli
export HENCH_NWC_URI="nostr+walletconnect://…"
cargo run --release
`}<span className="c"># dashboard: http://127.0.0.1:8932</span></pre>
                <button className="copy" type="button">Copy</button>
              </div>
              <p>The link in the third line comes from your own Lightning wallet. Then open the dashboard, check the prices and hours, and switch the worker on.</p>
            </div>
            <div>
              <h3>On a phone</h3>
              <p>Android 7 or newer. To build it you’ll need JDK 17, the Android SDK and your own Breez Spark API key.</p>
              <ol className="kit">
                <li><b>Build the native libraries</b><span>Each <code>native-*</code> folder in <a href={REPO_APP} data-event="hench_repo_click">the repo</a> has its own steps.</span></li>
                <li><b>Build the app</b><span>Add your Breez key, then run <code>./gradlew assembleRelease</code>.</span></li>
                <li><b>Open it</b><span>The first launch creates a wallet and turns the worker on. Back up the 12 recovery words right away: they’re the only way to restore your earnings.</span></li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </SitePage>
  )
}
