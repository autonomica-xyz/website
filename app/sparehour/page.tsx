import type { Viewport } from "next"
import Image from "next/image"
import SitePage from "@/components/site-page"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta(
  "/sparehour",
  "Sparehour · Autonomica",
  "An open-source, self-hosted queue for batch AI jobs across your own machines and rented GPUs. Run image generation, transcription, translation and prompt batches without paying an API."
)
export const viewport: Viewport = { themeColor: "#0b0a09" }

const REPO_CONTROLLER = "https://github.com/autonomica-xyz/sparehour"
const REPO_WORKER = "https://github.com/autonomica-xyz/sparehour-worker"

export default function SparehourPage() {
  return (
    <SitePage>
      <section className="intro spare">
        <div className="wrap">
          <div>
            <h1><span className="label">Sparehour</span> Every GPU gets a job.</h1>
            <p className="lede">Run big AI batches on your own machines instead of paying an API for them. Put the jobs in one queue, and every GPU you own or rent takes the ones it can do.</p>
            <div className="ctas">
              <a className="btn primary" href="#run">Run the queue</a>
              <a className="btn" href={REPO_CONTROLLER} data-event="sparehour_repo_click">See the code</a>
            </div>
          </div>
          <div className="shot">
            <Image src="/sparehour/screenshots/controller-dashboard.webp" width={1400} height={1000} alt="The Sparehour dashboard: 2 jobs running, 4 queued, 18 succeeded, with the backlog due to drain in about 37 seconds." preload />
          </div>
        </div>
      </section>

      <section className="paper light">
        <canvas className="edge" aria-hidden="true" />
        <div className="lanes">
          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>How it works</span> Two programs, one queue.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M12 7h5M26.4 7h7M33.4 2v10M33.4 2h9M33.4 12h9M33.4 7h9M42.2.2H64v3.6H42.2zM42.2 5.2H64v3.6H42.2zM42.2 10.2H64v3.6H42.2z" /><path className="f" d="M0 5.5h3v3H0zM4.5 5.5h3v3h-3zM9 5.5h3v3H9z" /><path strokeWidth=".6" d="M17.3 1.4h9v11.2h-9z" /><path strokeWidth=".5" d="M19.3 4.4h5M19.3 7h5M19.3 9.6h3" /><path strokeWidth="2" strokeDasharray="2 1.3" d="M43.8 2h15.2M43.8 7h8.6M43.8 12h18.5" /><rect className="job" x="36.4" y=".5" width="3" height="3" /></svg>
              </div>
              <div>
                <p>You run both of them yourself. There’s no hosted version.</p>
                <ul className="kit">
                  <li><a href={REPO_CONTROLLER} data-event="sparehour_repo_click">sparehour</a><small>Controller · GPL-3.0</small><span>Keeps the queue, matches each job to a machine that can do it, retries failures and checks the results.</span></li>
                  <li><a href={REPO_WORKER} data-event="sparehour_worker_repo_click">sparehour-worker</a><small>Worker · MIT</small><span>Runs on each machine and does the jobs, on NVIDIA, AMD or plain CPU.</span></li>
                </ul>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>The jobs</span> Four kinds of job, plus your own.</h2>
                <svg className="draw" viewBox="0 0 64 9" aria-hidden="true"><path d="M.2.2h10.8v8.6H.2zM13.4.2h10.8v8.6H13.4zM26.6.2h10.8v8.6H26.6zM39.8.2h10.8v8.6H39.8zM53 .2h10.8v8.6H53z" /><path className="f" d="M2 7.1V5.9h1.2V4.7h1.2V3.5h1.2v1.2h1.2v1.2H8v-1h1.2v2.2zM7.4 1.9h1.3v1.3H7.4zM41.2 1.5h5v3.2h-3v1.1h-1V4.7h-1z" /><path strokeWidth=".6" d="M15.4 2.7h6.8M15.4 4.5h6.8M15.4 6.3h3.8" /><path strokeWidth=".8" d="M28.6 3.8v1.4M30.2 2.6v3.8M31.8 1.8v5.4M33.4 3.1v2.8M35 2.2v4.6" /><path className="no" strokeWidth=".5" d="M44.6 3.8h4.6v2.8h-.8v1.1l-1.1-1.1h-2.7z" /><path className="job" d="M57.6 2.2h1.6v1.5h1.5v1.6h-1.5v1.5h-1.6V5.3h-1.5V3.7h1.5z" /></svg>
              </div>
              <div>
                <p>Each GPU takes one job at a time. Sparehour is for batches, not for training or for splitting one model across several GPUs.</p>
                <ul className="kit">
                  <li><b>Images</b><small>NVIDIA</small><span>Generated from text prompts with SDXL.</span></li>
                  <li><b>Prompt batches</b><small>NVIDIA</small><span>Lists of prompts, answered by a Qwen model on vLLM.</span></li>
                  <li><b>Transcription</b><small>NVIDIA</small><span>Parakeet or WhisperX, with timestamps and optional speaker labels.</span></li>
                  <li><b>Translation</b><small>NVIDIA</small><span>Argos or LibreTranslate.</span></li>
                  <li><b>Your own</b><small>Any hardware</small><span>Commands, containers or HTTP services that you define.</span></li>
                </ul>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>On each machine</span> You decide when it works.</h2>
                <Image src="/sparehour/screenshots/worker-dashboard.webp" width={1340} height={650} alt="The Sparehour Worker dashboard: working, with 1 of 2 slots busy and a job running." />
              </div>
              <div>
                <p>A spare machine is only useful if it stays out of your way. Each one gets its own controls.</p>
                <ul className="kit">
                  <li><b>Pick the jobs</b><span>Switch on the kinds of work this machine should take.</span></li>
                  <li><b>Work only when idle</b><span>It can hold off until nobody is using the computer.</span></li>
                  <li><b>Pause any time</b><span>New jobs stop coming in. The one that’s running gets to finish.</span></li>
                  <li><b>Keep it local</b><span>The dashboard only opens on the machine itself.</span></li>
                </ul>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>Rented GPUs</span> Rent only what the queue needs.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M.2.5h60v3H.2zM.2 10.5h43v3H.2z" /><rect className="job" x="0" y="5.4" width="26" height="3.2" /></svg>
              </div>
              <div>
                <p>When your own machines aren’t enough, Sparehour compares offers from Vast and Salad by what it would cost to finish your queue.</p>
                <p>Nothing is rented until you confirm it. Billing doesn’t stop by itself either, so shut the machines down when you’re done.</p>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>Your data</span> What stays where.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path strokeWidth=".6" d="M.3.4h20v13.2H.3zM43.7.4h20v13.2h-20z" /><path d="M20.6 7h22.8" /><path strokeWidth=".6" strokeDasharray="1.2 1" d="M27 0v14" /><path strokeWidth=".8" d="M8.6 7h6.6M12.4 7v2M14.8 7v2" /><circle className="coin" strokeWidth=".8" cx="7" cy="7" r="1.9" /><path className="f" d="M51.7 5h4v4h-4z" /><rect className="job" x="33" y="5.5" width="3" height="3" /></svg>
              </div>
              <div>
                <ul className="kit">
                  <li><b>Job files</b><span>A machine can only download a job’s files while it’s working on that job.</span></li>
                  <li><b>Provider keys</b><span>The keys for rented GPUs never leave the controller.</span></li>
                  <li><b>No code in jobs</b><span>A job only carries data. What runs is set by you, on the controller.</span></li>
                  <li><b>Checked models</b><span>Model versions are pinned, and the files are verified before they load.</span></li>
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
            <h2>Run the queue.</h2>
            <p>You’ll need Python 3.11 or newer. Models are set up separately, and the READMEs walk through it.</p>
          </header>
          <div className="two">
            <div>
              <h3>The controller</h3>
              <p>This starts the queue and makes two tokens: one for you, and one for a worker.</p>
              <div className="snip">
                <pre tabIndex={0}><span className="c"># controller</span>{`
git clone https://github.com/autonomica-xyz/sparehour.git
cd sparehour
python3 -m venv .venv
.venv/bin/pip install .
umask 077
mkdir -p state
.venv/bin/sparehour token --role admin --subject operator \\
  --expires-hours 24 > state/operator.token
.venv/bin/sparehour token --role agent --subject tower-a \\
  --scope routes=translate-batch --expires-hours 720 \\
  > state/tower-a.token
.venv/bin/sparehour serve --host 127.0.0.1 --port 8088
`}<span className="c"># dashboard: http://127.0.0.1:8088/dashboard</span></pre>
                <button className="copy" type="button">Copy</button>
              </div>
            </div>
            <div>
              <h3>A worker</h3>
              <p>Copy the worker’s token over as <code>token.txt</code> first. Workers connect over HTTPS, or over localhost on the same machine.</p>
              <div className="snip">
                <pre tabIndex={0}><span className="c"># worker</span>{`
git clone https://github.com/autonomica-xyz/sparehour.git
git clone https://github.com/autonomica-xyz/sparehour-worker.git
python3 -m venv ~/.local/share/sparehour-worker/venv
~/.local/share/sparehour-worker/venv/bin/pip install \\
  ./sparehour ./sparehour-worker
export PATH="$HOME/.local/share/sparehour-worker/venv/bin:$PATH"
sparehour-worker login --endpoint http://127.0.0.1:8088 \\
  --token-file token.txt --agent-id tower-a
sparehour-worker doctor
sparehour-worker select translate-batch
sparehour-worker run
`}<span className="c"># it prints the link to its own dashboard</span></pre>
                <button className="copy" type="button">Copy</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SitePage>
  )
}
