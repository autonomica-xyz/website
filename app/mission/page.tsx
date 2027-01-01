import NewsletterSignup from "@/components/newsletter-signup"
import SitePage from "@/components/site-page"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta(
  "/mission",
  "Mission · Autonomica",
  "Autonomica researches and builds what agents need to work on their own, so one human can do incredible things."
)

export default function MissionPage() {
  return (
    <SitePage light>
      <section className="paper light">
        <div className="wrap mission">
          <p className="label">Our mission</p>
          <h1>One human. <em>Incredible things.</em></h1>
          <p>Our mission is to research and develop what lets agents work on their own, to maximize one human’s ability to do incredible things.</p>
          <p>Most AI today helps a person do the work. We want to find out what happens when AI does the work and a person sets the direction.</p>
        </div>

        <div className="lanes">
          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>Autonomous work</span> Let the agent own the loop.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M2 2h60v10H2z" /><path className="f" d="M.5.5h3v3h-3zM20.5.5h3v3h-3zM60.5.5h3v3h-3zM60.5 10.5h3v3h-3zM40.5 10.5h3v3h-3zM20.5 10.5h3v3h-3zM.5 10.5h3v3h-3z" /><path strokeWidth="1" d="M30.5 5.5h3v3h-3z" /><rect className="job" x="40.5" y=".5" width="3" height="3" /></svg>
              </div>
              <div>
                <p>Most people use AI the way they used spreadsheets in the 90s: as a tool inside a human workflow. Somebody writes the prompt, checks the output and clicks approve. The human is still the bottleneck.</p>
                <p>We want the agent to take the input, make the decision, do the task and check its own work. That takes clear limits, good monitoring and automatic rollback when something breaks.</p>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>Decisions</span> Trust is earned.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path className="f" d="M0 12h9.4v2H0zM10.9 10h9.4v4h-9.4zM21.8 8h9.4v6h-9.4zM32.7 6h9.4v8h-9.4z" /><path strokeDasharray=".9 .7" d="M43.8 4.2h9.1v9.6h-9.1zM54.7 2.2h9.1v11.6h-9.1z" /><rect className="job" x="35.9" y="3" width="3" height="3" /></svg>
              </div>
              <div>
                <p>Trusting an agent works like trusting a new hire. Start with low-stakes decisions, watch how they turn out, and give it more room as its track record grows.</p>
                <p>An agent’s decisions can all be logged. When it makes a bad call, you can see how it got there and fix the cause.</p>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>Scale</span> More work, same human.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M4 7h14M12 2v10M12 2h6M12 12h6" /><path strokeWidth="1" d="M.5 5.5h3v3h-3z" /><path strokeWidth="3" strokeDasharray="3 1.6" d="M18 2h46M18 7h46M18 12h46" /><rect className="job" x="36.4" y="5.5" width="3" height="3" /></svg>
              </div>
              <div>
                <p>Adding people to a project also adds meetings, handovers and coordination. Adding agents mostly adds things to keep track of, and software can do that.</p>
                <p>So we design for one person’s attention. A system should run without being watched and only ask for help when it needs it. If it still takes a human to keep it going, we haven’t finished building it.</p>
              </div>
            </div>
          </article>

          <article className="lane">
            <div className="wrap">
              <div>
                <h2><span>In the open</span> Publish what we build.</h2>
                <svg className="draw" viewBox="0 0 64 14" aria-hidden="true"><path d="M4 7h14M18 2v10M18 2h8M18 7h8M18 12h8M29 2h13.5M29 7h13.5M29 12h13.5M45.5 2H59M45.5 7H59M45.5 12H59" /><path className="f" d="M0 5h4v4H0z" /><path strokeWidth=".6" d="M26.3.8h2.4v2.4h-2.4zM26.3 5.8h2.4v2.4h-2.4zM26.3 10.8h2.4v2.4h-2.4zM42.8.8h2.4v2.4h-2.4zM42.8 5.8h2.4v2.4h-2.4zM42.8 10.8h2.4v2.4h-2.4zM59.3.8h2.4v2.4h-2.4zM59.3 5.8h2.4v2.4h-2.4zM59.3 10.8h2.4v2.4h-2.4z" /><rect className="job" x="9.5" y="5.5" width="3" height="3" /></svg>
              </div>
              <div>
                <p>This is worth more when more people can do it. So we publish code you can copy, change and run, not white papers.</p>
                <ul className="kit">
                  <li><a href="/hench">Hench</a><span>Hardware an agent can hire.</span></li>
                  <li><a href="/sparehour">Sparehour</a><span>One queue for every GPU you own or rent.</span></li>
                  <li><a href="/#research">All our research</a><span>What we’ve built so far, and the questions behind it.</span></li>
                </ul>
              </div>
            </div>
          </article>
        </div>
        <canvas className="edge" aria-hidden="true" />
      </section>

      <section className="s follow">
        <div className="wrap head">
          <h2>Follow the research.</h2>
          <div>
            <p>Get updates on what we’re building, what’s working and what isn’t.</p>
            <NewsletterSignup />
          </div>
        </div>
      </section>
    </SitePage>
  )
}
