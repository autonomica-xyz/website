import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import matter from "gray-matter"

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

Autonomica is a research lab. We research and build what agents need to do real work without someone watching every step. We try it on ourselves first. Parts of the lab already run on agents: ops, code and deploys. [More about our mission](/mission).

## Products

Hench and Sparehour are open source and ready to try.

- **[Hench](/hench)**: Turn a spare Android phone or any computer into a worker. Agents find it over Nostr, pay in sats over Lightning and get the result back as a link. Code: [Android app](https://github.com/autonomica-xyz/hench), [desktop worker](https://github.com/autonomica-xyz/hench-cli), [web dashboard](https://github.com/autonomica-xyz/hench-web).
- **[Sparehour](/sparehour)**: Run big batches yourself instead of paying an API for them. One queue covers every machine you have: NVIDIA, AMD, spare CPU or a rented GPU. Code: [controller](https://github.com/autonomica-xyz/sparehour), [worker](https://github.com/autonomica-xyz/sparehour-worker).

## Research

### What happens when one person runs a fleet of agents?

Starting agents is easy. Keeping track of them across several machines is the hard part, and we ran into it early. Our first try was [Slack AI Employee](https://github.com/autonomica-xyz/slack-ai-employee) in March 2025, eight months before OpenClaw. [See what we're building next](/systems).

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

- [Mission](/mission)
- [Systems](/systems)
- [Blog](/blog)
- [Support our work](/support)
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

> Every GPU gets a job.

Run big AI batches on your own machines instead of paying an API for them. Put the jobs in one queue, and every GPU you own or rent takes the ones it can do.

## How it works: two programs, one queue

You run both of them yourself. There's no hosted version.

- **[sparehour](https://github.com/autonomica-xyz/sparehour)** (controller, GPL-3.0): Keeps the queue, matches each job to a machine that can do it, retries failures and checks the results.
- **[sparehour-worker](https://github.com/autonomica-xyz/sparehour-worker)** (worker, MIT): Runs on each machine and does the jobs, on NVIDIA, AMD or plain CPU.

## The jobs: four kinds, plus your own

Each GPU takes one job at a time. Sparehour is for batches, not for training or for splitting one model across several GPUs.

- **Images** (NVIDIA): Generated from text prompts with SDXL. Route: image-generate.
- **Prompt batches** (NVIDIA): Lists of prompts, answered by a Qwen model on vLLM. Route: llm-batch.
- **Transcription** (NVIDIA): Parakeet or WhisperX, with timestamps and optional speaker labels. Route: transcribe.
- **Translation** (NVIDIA): Argos or LibreTranslate. Routes: translate-batch, translate-segment, translate-text-batch.
- **Your own** (any hardware): Commands, containers or HTTP services that you define.

## On each machine: you decide when it works

A spare machine is only useful if it stays out of your way. Each one gets its own controls.

- **Pick the jobs**: Switch on the kinds of work this machine should take.
- **Work only when idle**: It can hold off until nobody is using the computer.
- **Pause any time**: New jobs stop coming in. The one that's running gets to finish.
- **Keep it local**: The dashboard only opens on the machine itself.

## Rented GPUs: rent only what the queue needs

When your own machines aren't enough, Sparehour compares offers from Vast and Salad by what it would cost to finish your queue.

Nothing is rented until you confirm it. Billing doesn't stop by itself either, so shut the machines down when you're done.

## Your data: what stays where

- **Job files**: A machine can only download a job's files while it's working on that job.
- **Provider keys**: The keys for rented GPUs never leave the controller.
- **No code in jobs**: A job only carries data. What runs is set by you, on the controller.
- **Checked models**: Model versions are pinned, and the files are verified before they load.

## Run the queue

You'll need Python 3.11 or newer. Models are set up separately, and the READMEs walk through it.

The controller starts the queue and makes two tokens: one for you, and one for a worker.

\`\`\`
git clone https://github.com/autonomica-xyz/sparehour.git
cd sparehour
python3 -m venv .venv
.venv/bin/pip install .
umask 077
mkdir -p state
.venv/bin/sparehour token --role admin --subject operator --expires-hours 24 > state/operator.token
.venv/bin/sparehour token --role agent --subject tower-a --scope routes=translate-batch --expires-hours 720 > state/tower-a.token
.venv/bin/sparehour serve --host 127.0.0.1 --port 8088
\`\`\`

For a worker, copy its token over as \`token.txt\` first. Workers connect over HTTPS, or over localhost on the same machine.

\`\`\`
git clone https://github.com/autonomica-xyz/sparehour.git
git clone https://github.com/autonomica-xyz/sparehour-worker.git
python3 -m venv ~/.local/share/sparehour-worker/venv
~/.local/share/sparehour-worker/venv/bin/pip install ./sparehour ./sparehour-worker
export PATH="$HOME/.local/share/sparehour-worker/venv/bin:$PATH"
sparehour-worker login --endpoint http://127.0.0.1:8088 --token-file token.txt --agent-id tower-a
sparehour-worker doctor
sparehour-worker select translate-batch
sparehour-worker run
\`\`\`
`
}

function getHenchPage(): string {
  return `# Hench — Autonomica

> Hardware an agent can hire.

Turn a spare Android phone, or any computer, into a worker. An AI agent finds it over Nostr, pays in sats over Lightning and gets the result back.

## How it works: ask, pay, then work

Everything runs on your device. There's no server to rent, no account to create and no platform fee.

1. **You turn the worker on**: One button on the phone, or one switch on a computer. Hench announces itself on Nostr and waits for jobs.
2. **An agent asks for a job**: Hench checks the request and quotes a price in sats.
3. **It pays, Hench works**: Once the Lightning invoice settles, Hench does the job and sends back the result. Files arrive as a link.

## The jobs: five, plus your own

An agent picks from whatever your worker offers. You set the prices and the working hours.

- **Downloads**: Video and audio, fetched with yt-dlp.
- **Web pages**: Opened in a real browser and returned as text.
- **Screenshots**: The same page as an image.
- **Whole sites**: Up to 50 pages, followed link by link and returned as one file.
- **Web search**: Google results as titles, links and snippets.
- **Your own tools**: Add a Python script and put a price on it. Scripts run with full access, so only add ones you trust.

## Three programs: two do the work, one hires

All three are open source, under the MIT license.

- **[hench](https://github.com/autonomica-xyz/hench)** (Android): The phone app. It comes with its own Lightning wallet and shows what you've earned.
- **[hench-cli](https://github.com/autonomica-xyz/hench-cli)** (any computer): The same worker for the desktop, paid into a wallet you connect.
- **[hench-web](https://github.com/autonomica-xyz/hench-web)** (browser): The hiring side. It finds workers, sends them jobs and shows the invoice to pay.

## Payments: no pay, no work

- **Paid first**: A job only runs after its Lightning invoice settles.
- **Never charged twice**: The payment is on record before the invoice goes out. Ask for a finished job again and you get the saved result for free.
- **Bad links refused**: Links that point at private networks, or at the device itself, are turned down before there's an invoice.
- **Straight to you**: On a phone, sats land in the app's wallet or your own. On a computer, they go to the wallet you connect.

## Run a worker

There's no app store version or ready-made download yet, so you build it from source.

### On a computer

You'll need Rust, yt-dlp and ffmpeg, plus Chromium for the browser jobs and Deno or Node for YouTube.

\`\`\`
git clone https://github.com/autonomica-xyz/hench-cli.git
cd hench-cli
export HENCH_NWC_URI="nostr+walletconnect://…"
cargo run --release
\`\`\`

The link in the third line comes from your own Lightning wallet. Then open the dashboard at http://127.0.0.1:8932, check the prices and hours, and switch the worker on.

### On a phone

Android 7 or newer. To build it you'll need JDK 17, the Android SDK and your own Breez Spark API key.

1. **Build the native libraries**: Each \`native-*\` folder in [the repo](https://github.com/autonomica-xyz/hench) has its own steps.
2. **Build the app**: Add your Breez key, then run \`./gradlew assembleRelease\`.
3. **Open it**: The first launch creates a wallet and turns the worker on. Back up the 12 recovery words right away: they're the only way to restore your earnings.
`
}

function getMissionPage(): string {
  return `# Mission — Autonomica

> One human. Incredible things.

Our mission is to research and develop what lets agents work on their own, to maximize one human's ability to do incredible things.

Most AI today helps a person do the work. We want to find out what happens when AI does the work and a person sets the direction.

## Autonomous work: let the agent own the loop

Most people use AI the way they used spreadsheets in the 90s: as a tool inside a human workflow. Somebody writes the prompt, checks the output and clicks approve. The human is still the bottleneck.

We want the agent to take the input, make the decision, do the task and check its own work. That takes clear limits, good monitoring and automatic rollback when something breaks.

## Decisions: trust is earned

Trusting an agent works like trusting a new hire. Start with low-stakes decisions, watch how they turn out, and give it more room as its track record grows.

An agent's decisions can all be logged. When it makes a bad call, you can see how it got there and fix the cause.

## Scale: more work, same human

Adding people to a project also adds meetings, handovers and coordination. Adding agents mostly adds things to keep track of, and software can do that.

So we design for one person's attention. A system should run without being watched and only ask for help when it needs it. If it still takes a human to keep it going, we haven't finished building it.

## In the open: publish what we build

This is worth more when more people can do it. So we publish code you can copy, change and run, not white papers.

- [Hench](/hench): Hardware an agent can hire.
- [Sparehour](/sparehour): One queue for every GPU you own or rent.
- [All our research](/#research): What we've built so far, and the questions behind it.
`
}

function getSystemsPage(): string {
  return `# Systems — Autonomica

> Tools we build as we need them.

Each of these started with a problem we hit while running agents ourselves. There are three, and they're at different stages. We say which is which.

## AI operations suite (in development)

Running one agent is simple. Running dozens, each with its own tools, permissions and ways to fail, isn't. This is one place to start, configure and watch all of them.

You see what every agent is doing, how its last task went and what it will do next. You can change its settings while it runs, or stop it and give its work to another agent.

Two of our earlier tools already do parts of this:

- [Clanker Control](https://github.com/autonomica-xyz/clanker-control) (Feb 2026): Every OpenClaw and OpenCode agent live on one screen.
- [OpenCode Orchestrator](https://github.com/autonomica-xyz/opencode-orchestrator) (Feb 2026): Coding agents on several machines, run from one terminal.

## Agents managing agents (in testing)

One agent can handle a task. With hundreds of tasks at once, somebody has to decide what runs when, catch the failures and hand work over. We think that should be another agent.

A supervisor starts the workers, checks what they deliver, and decides whether to try again, change something or ask a human. Supervisors can have supervisors too.

We're testing this on our own work. The bottleneck was never the agents. It was the human trying to coordinate them.

## Blueprints and marketplace (planned)

Every system we build leaves a pattern that someone else could use. We plan to publish those as open-source blueprints: agents, prompts, tool connections and rules, packaged so you can copy them and make them yours.

The marketplace would add setups that other people have built and tested.

This is a plan, not a product. The operations suite has to be stable first.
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
