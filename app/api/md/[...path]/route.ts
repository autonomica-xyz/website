import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { getServiceMarkdown, getServicesIndexMarkdown } from "@/lib/services-data"

function mdResponse(content: string) {
  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  })
}

function notFoundResponse() {
  return new NextResponse("# 404 — Page Not Found\n\nThe requested page does not exist.\n", {
    status: 404,
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  })
}

function getHomePage(): string {
  return `# Autonomica

> An AI research lab. What happens when agents become fully autonomous? We don't know yet, but we plan to find out.

## Mission

Agents that work on their own, so one human can do incredible things.

Autonomica is a research lab. We research and build what agents need to do real work without someone watching every step. We try it on ourselves first. Parts of the lab already run on agents: ops, code and deploys.

## Products

Hench and Sparehour are open source and ready to try.

- **[Hench](/hench)**: Turn a spare Android phone or any computer into a worker. Agents find it over Nostr, pay in sats over Lightning and get the result back as a link. Code: [Android app](https://github.com/autonomica-xyz/hench), [desktop worker](https://github.com/autonomica-xyz/hench-cli), [web dashboard](https://github.com/autonomica-xyz/hench-web).
- **[Sparehour](/sparehour)**: Run big batches yourself instead of paying an API for them. One queue covers every machine you have: NVIDIA, AMD, spare CPU or a rented GPU. Code: [controller](https://github.com/autonomica-xyz/sparehour), [worker](https://github.com/autonomica-xyz/sparehour-worker).

## Research

### What happens when one person runs a fleet of agents?

Starting agents is easy. Keeping track of them across several machines is the hard part, and we ran into it early. Our first try was [Slack AI Employee](https://github.com/autonomica-xyz/slack-ai-employee) in March 2025, eight months before OpenClaw.

- [OpenCode Orchestrator](https://github.com/autonomica-xyz/opencode-orchestrator) (Feb 2026): Coding agents on several machines, run from one terminal. Another agent can drive it too.
- [Clanker Control](https://github.com/autonomica-xyz/clanker-control) (Feb 2026): Every OpenClaw and OpenCode agent live on one screen. Message one, or all of them.
- [Workqueue](https://github.com/autonomica-xyz/workqueue) (Apr 2026): Agents and scripts drop jobs in, and the right machine picks them up.
- [Nostr AI Swarm](https://github.com/autonomica-xyz/nostr-ai-swarm) (Aug 2025): Agents with different roles argue a question out over Nostr.

### What happens when you stop paying for API calls?

The goal is the same results you'd pay an API for, from GPUs you own or rent. That means getting everything out of every one of them.

- [Sparehour](/sparehour) (Sep 2026): One queue that keeps all your GPUs busy, owned or rented.

### What happens when an agent can hire help?

Some jobs need a phone, a real browser or someone else's computer. An agent should be able to find one, pay for that one job and get the result back.

- [Hench](/hench) (Sep 2026): Turns a spare phone or computer into a worker that agents can hire by the job.
- [Sovereign Agents](https://sovereignagents.ai/) (Nov 2026): Agents that hold their own keys and pay their own way.

### What happens when every spare computer runs AI?

AI shouldn't depend on a few big companies. We want it to be trivial for anyone to run on a spare computer. Once enough people do, it's impossible to control or stop.

- [llm-stick](https://github.com/autonomica-xyz/llm-stick) (Dec 2026): A bootable USB image that turns any computer into an inference server.

### What happens when small models hunt for security holes?

Instead of asking one big model to find the bugs, we send in many small, narrow searches and have a second group try to disprove whatever they find.

- [codesec](https://github.com/autonomica-xyz/codesec) (Jul 2026): Built on [evilsocket's audit](https://github.com/evilsocket/audit). We added a panel that argues against each finding, memory between runs, and a setup that runs entirely on your own GPU.

### What happens when agents do the marketing?

We wanted one person to be able to market several projects at once. Agents wrote the drafts, made the visuals and lined up the posts. A person approved each one before it went out.

- [Draper](https://github.com/autonomica-xyz/draper) (Sep 2026): Our marketing engine, from content plan to scheduled post.

## Links

- [Support our work](/support)
- [Blog](/blog)
- [GitHub](https://github.com/autonomica-xyz)
- [X](https://x.com/AutonomicaAI)
- Email: hello@autonomica.xyz
`
}

function getSupportPage(): string {
  return `# Support our work — Autonomica

> Keep the agents running.

Autonomica is a research lab. Your support pays for GPU time and tokens.

- **With bitcoin**: Send it over Lightning to aljaz@minibits.cash. You choose the amount.
- **With a card**: [Sponsor us on GitHub](https://github.com/sponsors/aljazceru), monthly or one-time. You'll need a GitHub account.

Payments go to Aljaz, who runs the lab. Autonomica isn't a registered charity, so they aren't tax-deductible.
`
}

function getSparehourPage(): string {
  return `# Sparehour — Autonomica

> Batch AI jobs across your own machines and rented GPUs. Open source and self-hosted.

Sparehour runs batch AI jobs across your own machines and rented GPUs. Queue transcription, translation, image generation, or prompt batches, and let available workers pick up compatible jobs.

The controller manages the queue. Sparehour Worker runs jobs on each machine, with controls for which workloads it accepts and when it works.

## Controller

- Keep jobs in a durable queue, with retries and cancellation.
- Match jobs to workers by hardware, workload support, and installed models.
- Validate results against each workload's output requirements.
- Compare Vast and Salad offers by estimated queue completion cost. Deployment requires your approval.

## Worker

- Contribute NVIDIA, AMD, or CPU capacity.
- See which workloads your machine supports and choose what it accepts.
- Enable idle-only mode to accept work only when the machine is confirmed idle.
- Pause new jobs without interrupting work already in progress.
- Manage the worker from a dashboard accessible only on the local machine.

## Bundled routes

- **image-generate** — SDXL images (NVIDIA)
- **llm-batch** — Qwen prompt batches on vLLM (NVIDIA)
- **transcribe** — Parakeet or WhisperX, with timestamps and optional speaker labels (NVIDIA)
- **translate-batch / translate-segment / translate-text-batch** — translation via Argos or LibreTranslate (NVIDIA)

You can add your own job types, including plain CPU work.

## Trust boundaries

- Workers can download job inputs only while holding an active lease for that job.
- Credentials for rented GPU providers stay on the controller, never on workers.
- Workloads define trusted executors. Job submissions supply data, not executable code.
- Bundled model versions are pinned. Their files are verified with SHA-256 before loading.

## Limits

- Batch jobs, not training or model sharding. Each GPU runs one job at a time.
- Bundled ML workloads require NVIDIA. AMD and CPU workers need compatible custom workloads.
- Install from source. The packages are not published on PyPI.
- Self-hosted, not a hosted service. You run the controller and workers.

## Getting started

1. Clone both repos (Python 3.10+).
2. \`pip install\` both packages into one venv; provision model weights separately.
3. \`sparehour serve\` starts the controller queue and workbench at /dashboard; \`sparehour token\` issues a scoped token.
4. \`sparehour-worker login\`, \`sparehour-worker doctor\`, \`sparehour-worker select\`, \`sparehour-worker run\` enlists a worker.

## Links

- [Product page](/sparehour)
- [Sparehour controller](https://github.com/autonomica-xyz/sparehour) — GPL-3.0-or-later
- [Sparehour Worker](https://github.com/autonomica-xyz/sparehour-worker) — MIT
`
}

function getHenchPage(): string {
  return `# Hench — Autonomica

> Open source (MIT).

Hench is a worker app for a spare Android phone. Switch it on and it announces itself on Nostr relays. An AI agent asks for a job, Hench quotes a price in sats, the agent pays a Lightning invoice, and the phone does the work.

Everything runs on the device. No server to rent, no account to create. Prefer a computer? hench-cli runs the same worker on a desktop. For the side sending jobs, hench-web is a single browser page that finds workers and handles payment.

## How it works

1. **Turn the worker on** — One button on the phone, or one switch in the desktop dashboard. Hench announces itself on Nostr relays and starts listening for jobs.
2. **A client asks for a job** — Usually an AI agent. Hench checks the request and quotes a price in sats.
3. **They pay, the phone works** — Hench creates a Lightning invoice. After it settles, Hench runs the job, uploads the result to a Blossom server and sends back the link.

## The phone app

- Runs as a foreground service on Android 7.0 (API 24) or newer. Verified on arm64 devices.
- A dashboard shows worker on/off, sats earned, jobs executed and the latest job's status.
- Built-in job: media downloads, with yt-dlp bundled on the phone.
- Add your own paid tools: a small manifest and one Python script. Scripts get full app access, so install only ones you trust.
- Set a base price per job, per-hour rates for audio and video, and the hours the worker takes jobs.

## The desktop worker

- The same worker for any computer, written in Rust. Hench clients find it the same way they find phones.
- Offers the media download job, using yt-dlp and ffmpeg installed on the machine.
- Paid through your own Lightning wallet over Nostr Wallet Connect (NWC).
- A local web dashboard on 127.0.0.1:8932 for prices, hours, relays and the worker switch. Binding it to another address requires a token.
- Settings are saved to a private file and take effect on save.

## The client

- A static page with no build step. Its libraries are bundled in the repo, so nothing loads from a CDN.
- Finds Hench workers from their Nostr announcements, with their tools and prices in sats.
- Checks the signature on every worker announcement and reply, so a forged invoice can't redirect your payment.
- Shows a QR code and a lightning: link for the invoice, then streams progress and the result.

## Payments

- **Pay, then work** — A job runs only after its Lightning invoice settles.
- **No double charging** — The payment record is saved before the invoice is created. If it can't be saved, no invoice is issued. Repeating a finished call returns the saved result without a new charge.
- **Checked before invoicing** — Download links that resolve to the phone itself or to private network addresses are refused before any invoice is created.
- **Your wallet** — On the phone, earnings settle to a built-in Breez Spark wallet (back up its 12 recovery words) or your own wallet over NWC. On a desktop, they settle to whatever wallet your NWC link points at.

## What it isn't

- Not on an app store yet. There is no published APK; build from source.
- Building the phone app needs JDK 17+, the Android SDK (API 37), the native libraries built from the repo's native-* folders, and your own Breez Spark API key.
- hench-cli is built from source with the Rust toolchain. There are no prebuilt binaries yet.
- Not a hosted service. You run the worker; results are delivered as links on Blossom servers.

## Try it

1. **Phone: build hench** — Build the native libraries, add your own Breez key in breez.txt, then ./gradlew assembleRelease.
2. **Phone: open the app** — First launch creates the wallet and turns the worker on. Back up the 12 recovery words in Settings → Wallet first.
3. **Desktop: run hench-cli** — Install Rust, yt-dlp and ffmpeg, set HENCH_NWC_URI to your wallet's NWC link, then cargo run --release.
4. **Desktop: switch it on** — Open http://127.0.0.1:8932, check prices and hours, and flip the worker on.

## Links

- [Product page](/hench)
- [hench](https://github.com/autonomica-xyz/hench)
- [hench-cli](https://github.com/autonomica-xyz/hench-cli)
- [hench-web](https://github.com/autonomica-xyz/hench-web)
`
}


function getMissionPage(): string {
  return `# Mission — Autonomica

> One founder. Infinite AI.

Autonomica is building the first company where AI doesn't just assist operations, it owns them. A single human founder sets direction. Everything else — from product development to customer operations to financial management — runs on AI systems that make decisions, execute, and improve on their own.

This page explains the four pillars that make it work.

---

## 01 — Autonomous Operations

Most companies use AI the way they used spreadsheets in the 90s: a tool that sits inside human workflows. Somebody prompts it, reviews the output, clicks approve. The human is still the bottleneck. We're doing something different. At Autonomica, AI owns the loop. It receives inputs, makes decisions, executes tasks, and reviews its own output. The human founder sets direction and handles edge cases that genuinely require judgment. Everything else runs without waiting for a person to be available, awake, or in the right mood.

This sounds riskier than it is. An AI agent that deploys code, monitors the result, and rolls back on failure is more reliable than a tired engineer pushing at 2 AM. The trick is scoping autonomy correctly: give agents clear boundaries, good monitoring, and real consequences for failure (like automatic rollbacks), and they outperform human-in-the-loop setups on both speed and error rate.

What breaks when you remove humans? Less than you'd think. Most operational work is pattern matching and execution against known criteria. The parts that actually need human judgment, like picking which market to enter or deciding company values, are strategic and infrequent. The 95% that's operational? That's where AI thrives.

---

## 02 — AI Decision Making

Here's the uncomfortable truth about most "AI-powered" companies: a human still makes every decision that matters. The AI drafts, suggests, recommends. Then someone clicks approve. That's not AI decision making. That's autocomplete with extra steps.

At Autonomica, AI makes real calls. Not just "should this email use subject line A or B" but "should we pursue this partnership, and if so, what terms should we propose?" The system evaluates options against defined criteria, weighs tradeoffs, and acts. The founder doesn't review every decision. The founder reviews the decision-making framework, and adjusts it when the outcomes indicate the criteria need updating.

The trust problem is real, and we don't pretend it isn't. You build trust the same way you would with a new hire: start with low-stakes decisions, monitor outcomes, widen the scope as the track record develops. The difference is that AI decisions are fully logged, auditable, and reproducible. When a human VP makes a bad call, you get a post-hoc rationalization. When an AI agent makes a bad call, you get the exact reasoning chain and can fix the model that produced it.

---

## 03 — Scalable Growth

Traditional companies hit a ceiling: to do more, you hire more people. More people means more coordination, more meetings, more management overhead. Scaling a team from 10 to 100 doesn't give you 10x output. It gives you maybe 3x output and 10x communication cost.

An AI-operated company has different economics. Adding capacity means spinning up more agents, not onboarding new employees. There's no ramp-up time. No culture fit interviews. No benefits administration. The infrastructure compounds: every system we build makes the next one cheaper to deploy. One founder with the right stack can sustain throughput that would normally require a mid-size team.

"One founder, unlimited throughput" isn't a tagline. It's an engineering constraint we design around. It forces us to build systems that don't require human attention to function, monitoring that surfaces only what actually needs intervention, and workflows that heal themselves. If something requires a human touch to run, we haven't finished building it yet.

---

## 04 — Open Blueprints

We publish everything. Not because it's a nice marketing story, but because the value of autonomous business operations increases when more people do it. A single company running on AI agents is an experiment. A thousand companies doing it creates an ecosystem, shared tooling, proven patterns, and a labor market for people who build these systems.

Our blueprints are runnable configurations, not whitepapers. You won't find 40-page PDFs with conceptual diagrams. You'll find agent configs, prompt templates, monitoring dashboards, and deployment scripts. Things you can fork, modify, and run today. The goal is that someone with technical ability and a business idea can go from zero to an operational AI-run company by following the blueprint and adapting it to their domain.

Who is this for? Founders who want to build companies that run lean from day one. Engineers who want to understand how to wire AI agents into production business workflows. And researchers who want real-world data on what happens when you remove humans from operational loops. We're the experiment. The blueprints are the lab notes.
`
}

function getSystemsPage(): string {
  return `# Systems — Autonomica

> Tools we build as we need them.

Autonomica builds products that solve our own problems first. Every tool listed here exists because we hit a wall running our AI-operated company and had to build something to get past it. They fund the mission and serve others on the same path.

Three products, each at a different stage. We're honest about where things stand.

---

## 01 — AI Operations Suite

**Status: IN DEVELOPMENT**

Running one AI agent is simple. Running dozens of them across every department of a business, each with different tools, permissions, and failure modes, is an unsolved problem. The AI Operations Suite is our answer: a management layer for deploying, configuring, and monitoring AI agents at scale.

Concretely, this means a dashboard where you can see every agent that's running, what it's doing, how it performed on its last task, and what it's about to do next. You can adjust an agent's configuration without redeploying it. You can set up orchestration rules ("if the customer support agent escalates, route to the sales agent") without writing code. You can kill a misbehaving agent and have its tasks redistributed automatically.

We're building this because we need it. Autonomica runs on these agents, and managing them through config files and manual monitoring stopped scaling months ago. The operations suite is the control plane we wish existed. It's in active development and we're using it internally as the primary test environment.

---

## 02 — Agents Managing Agents

**Status: TESTING**

One agent can handle a task. But running a business means hundreds of tasks happening concurrently, with dependencies between them, and somebody needs to decide what runs when, catch failures, reallocate work, and spin up new agents when load spikes. That somebody shouldn't be a human refreshing a dashboard. It should be another agent.

Agents Managing Agents is our orchestration layer: supervisor agents that deploy worker agents, monitor their output, intervene when things go sideways, and scale capacity up or down based on actual demand. A supervisor agent doesn't just dispatch tasks. It evaluates whether the worker's output met the criteria, decides whether to retry or escalate, and adjusts the worker's configuration based on patterns it observes over time. The hierarchy can go multiple levels deep. A department-level agent coordinates team-level agents, which each manage individual task agents.

This is how you get from "one founder with some AI tools" to "one founder running an entire company." You don't hire more people. You give your best agents the ability to manage other agents. We're testing this internally now, and the results are clear: the bottleneck in scaling agentic work was never the agents themselves. It was the human trying to orchestrate all of them.

---

## 03 — Blueprints & Marketplace

**Status: PLANNED**

Every system we build at Autonomica produces a byproduct: a pattern that someone else could reuse. The customer support agent we configured, the deployment pipeline we wired up, the financial monitoring dashboard we built. These are all replicable, and we plan to make them available as open source blueprints.

Blueprints aren't documentation. They're runnable configurations: agent definitions, prompt templates, tool integrations, and orchestration rules packaged so you can fork them and adapt them to your context. The marketplace adds a layer on top: agent configurations that other operators have built and validated, available to deploy directly or modify.

This is planned, not built. We need to get our own operations suite stable before we can package our patterns for external use. The vision is straightforward: reduce the time from "I want an AI agent that handles X" to "I have one running" from weeks to hours. We'll share more specifics when we're closer to shipping.
`
}

function getBlogIndexPage(): string {
  const postsDirectory = path.join(process.cwd(), "content/blog")
  let postsSection = ""

  try {
    if (fs.existsSync(postsDirectory)) {
      const fileNames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith(".md"))
      const posts = fileNames
        .map((fileName) => {
          const slug = fileName.replace(/\.md$/, "")
          const fullPath = path.join(postsDirectory, fileName)
          const fileContents = fs.readFileSync(fullPath, "utf8")
          const { data } = matter(fileContents)
          const date = data.date
            ? new Date(data.date).toISOString().split("T")[0]
            : "Unknown"
          return { slug, title: data.title, description: data.description, date, tags: data.tags }
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

      postsSection = posts
        .map(
          (p) =>
            `### [${p.title}](/blog/${p.slug})\n\n**${p.date}**${p.tags?.length ? ` | ${p.tags.join(", ")}` : ""}\n\n${p.description}\n`
        )
        .join("\n---\n\n")
    }
  } catch {
    postsSection = "*No posts available.*\n"
  }

  return `# Blog — Autonomica

> Insights and updates from inside the experiment.

---

${postsSection}`
}

function getBlogPost(slug: string): string | null {
  const fullPath = path.join(process.cwd(), "content/blog", `${slug}.md`)

  if (!fs.existsSync(fullPath)) {
    return null
  }

  return fs.readFileSync(fullPath, "utf8")
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params
  const pagePath = segments.join("/")

  switch (pagePath) {
    case "index":
      return mdResponse(getHomePage())
    case "support":
      return mdResponse(getSupportPage())
    case "mission":
      return mdResponse(getMissionPage())
    case "systems":
      return mdResponse(getSystemsPage())
    case "blog":
      return mdResponse(getBlogIndexPage())
    case "sparehour":
      return mdResponse(getSparehourPage())
    case "hench":
      return mdResponse(getHenchPage())
    case "services":
      return mdResponse(getServicesIndexMarkdown())
    case "services/sovereign-ai":
      return mdResponse(getServiceMarkdown("sovereign-ai"))
    case "services/ai-agents":
      return mdResponse(getServiceMarkdown("ai-agents"))
    case "services/applied-ai-engineering":
      return mdResponse(getServiceMarkdown("applied-ai-engineering"))
    default: {
      // Handle blog posts: blog/{slug}
      if (segments[0] === "blog" && segments.length === 2) {
        const content = getBlogPost(segments[1])
        if (content) {
          return mdResponse(content)
        }
      }
      return notFoundResponse()
    }
  }
}
