import NewsletterSignup from "@/components/newsletter-signup"
import SitePage from "@/components/site-page"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta(
  "/systems",
  "Systems · Autonomica",
  "The systems Autonomica is building to run many agents at once: an operations suite, agents that manage agents, and open-source blueprints."
)

export default function SystemsPage() {
  return (
    <SitePage light>
      <section className="paper light">
        <div className="wrap mission">
          <p className="label">Systems</p>
          <h1>Tools we build <em>as we need them.</em></h1>
          <p>Each of these started with a problem we hit while running agents ourselves.</p>
          <p>There are three, and they’re at different stages. We say which is which.</p>
        </div>

        <div className="lanes">
          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>In development</span> AI operations suite</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M.2.2h63.6v13.6H.2zM13 .2v13.6" /><path strokeWidth=".6" d="M2.5 3h8M2.5 5.5h6M2.5 8h8M2.5 10.5h5" /><path className="f" d="M16.2 2.2h3.6v3.6h-3.6zM23 2.2h3.6v3.6H23zM36.6 2.2h3.6v3.6h-3.6zM43.4 2.2H47v3.6h-3.6zM50.2 2.2h3.6v3.6h-3.6zM16.2 8.2h3.6v3.6h-3.6zM29.8 8.2h3.6v3.6h-3.6zM36.6 8.2h3.6v3.6h-3.6zM50.2 8.2h3.6v3.6h-3.6zM57 8.2h3.6v3.6H57z" /><path d="M30 2.4h3.2v3.2H30zM57.2 2.4h3.2v3.2h-3.2zM23.2 8.4h3.2v3.2h-3.2z" /><rect className="job" x="43.4" y="8.2" width="3.6" height="3.6" /></svg>
              </div>
              <div>
                <p>Running one agent is simple. Running dozens, each with its own tools, permissions and ways to fail, isn’t. This is one place to start, configure and watch all of them.</p>
                <p>You see what every agent is doing, how its last task went and what it will do next. You can change its settings while it runs, or stop it and give its work to another agent.</p>
                <p>Two of our earlier tools already do parts of this:</p>
                <ul className="kit">
                  <li><a href="https://github.com/autonomica-xyz/clanker-control">Clanker Control</a><small>Feb 2026</small><span>Every OpenClaw and OpenCode agent live on one screen.</span></li>
                  <li><a href="https://github.com/autonomica-xyz/opencode-orchestrator">OpenCode Orchestrator</a><small>Feb 2026</small><span>Coding agents on several machines, run from one terminal.</span></li>
                </ul>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>In testing</span> Agents managing agents</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M4 7h22M15 2v10M15 2h11M15 12h11M29 2h13M29 7h13M29 12h13" /><path className="f" d="M0 5h4v4H0zM26 .5h3v3h-3zM26 5.5h3v3h-3zM26 10.5h3v3h-3z" /><path strokeWidth="2" strokeDasharray="2 1.3" d="M42 2h22M42 7h22M42 12h22" /><rect className="job" x="34" y="5.5" width="3" height="3" /></svg>
              </div>
              <div>
                <p>One agent can handle a task. With hundreds of tasks at once, somebody has to decide what runs when, catch the failures and hand work over. We think that should be another agent.</p>
                <p>A supervisor starts the workers, checks what they deliver, and decides whether to try again, change something or ask a human. Supervisors can have supervisors too.</p>
                <p>We’re testing this on our own work. The bottleneck was never the agents. It was the human trying to coordinate them.</p>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>Planned</span> Blueprints and marketplace</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path className="f" d="M2 2.2h3.2v3.2H2zM8.4 2.2h3.2v3.2H8.4zM5.2 8.6h3.2v3.2H5.2z" /><path d="M.2.2h13.2v13.6H.2zM3.6 5.4v1.6H10V5.4M6.8 7v1.6M13.4 7h11" /><path strokeDasharray=".9 .7" d="M24.4.2h11.2v13.6H24.4zM38.6.2h11.2v13.6H38.6zM52.6.2h11.2v13.6H52.6z" /><rect className="job" x="17.5" y="5.5" width="3" height="3" /></svg>
              </div>
              <div>
                <p>Every system we build leaves a pattern that someone else could use. We plan to publish those as open-source blueprints: agents, prompts, tool connections and rules, packaged so you can copy them and make them yours.</p>
                <p>The marketplace would add setups that other people have built and tested.</p>
                <p>This is a plan, not a product. The operations suite has to be stable first.</p>
              </div>
            </div>
          </article>
        </div>
        <canvas className="edge" aria-hidden="true" />
      </section>

      <section className="s follow">
        <div className="wrap head">
          <h2>Get early access.</h2>
          <div>
            <p>Sign up to hear first when something here is ready for other people to use.</p>
            <NewsletterSignup />
          </div>
        </div>
      </section>
    </SitePage>
  )
}
