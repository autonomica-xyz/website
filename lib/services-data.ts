export type ServiceSlug = "sovereign-ai" | "ai-agents" | "applied-ai-engineering"

export interface ArchitecturePattern {
  code: string
  title: string
  summary: string
  diagram: string[]
  specs: string[]
  guarantees: string[]
}

export interface MatrixRow {
  category: string
  scope: string
  controls: string
}

export interface ProofPoint {
  name: string
  href: string
  external?: boolean
  kind: string
  description: string
}

export interface EngagementModel {
  code: string
  name: string
  duration: string
  fit: string
  deliverables: string[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface ServicePageData {
  slug: ServiceSlug
  path: string
  shortTitle: string
  navLabel: string
  seoTitle: string
  seoDescription: string
  serviceType: string
  areaServed: string[]
  eyebrow: string
  heroTitleLine1: string
  heroTitleAccent: string
  heroSubtitle: string
  jurisdictionTags: string[]
  ctaSubject: string
  ctaLabel: string
  contextSection: {
    heading: string
    accent: string
    lead: string
    failureModes: { label: string; title: string; detail: string }[]
  }
  architectureSection: {
    heading: string
    accent: string
    intro: string
    patterns: ArchitecturePattern[]
  }
  matrixSection: {
    label: string
    heading: string
    accent: string
    intro: string
    columns: [string, string, string]
    rows: MatrixRow[]
    footnote?: string
  }
  proofSection: {
    heading: string
    accent: string
    intro: string
    items: ProofPoint[]
  }
  engagementSection: {
    heading: string
    accent: string
    intro: string
    models: EngagementModel[]
  }
  faqs: FaqItem[]
}

export const SERVICE_PAGES: Record<ServiceSlug, ServicePageData> = {
  "sovereign-ai": {
    "slug": "sovereign-ai",
    "path": "/services/sovereign-ai",
    "shortTitle": "Sovereign & Confidential AI",
    "navLabel": "Sovereign AI",
    "seoTitle": "Sovereign & Confidential AI Deployment (Switzerland & UAE/GCC) - Autonomica",
    "seoDescription": "Deploy hardware-attested TEE inference and in-region sovereign AI infrastructure on dedicated H100/H200 GPUs or on-premises clusters. Engineered for Swiss FADP and UAE/GCC data residency.",
    "serviceType": "Sovereign and Confidential AI Infrastructure Deployment",
    "areaServed": [
      "Switzerland",
      "United Arab Emirates",
      "Gulf Cooperation Council",
      "European Union"
    ],
    "eyebrow": "Enterprise Infrastructure · Switzerland & UAE/GCC",
    "heroTitleLine1": "Sovereign & Confidential AI,",
    "heroTitleAccent": "verifiable in hardware.",
    "heroSubtitle": "Deploy open-weight and custom models inside hardware-attested Trusted Execution Environments (TEEs), dedicated in-region H100/H200 clusters, or air-gapped on-premises infrastructure—engineered for Swiss FADP and UAE/GCC data residency without relying on contractual zero-retention promises.",
    "jurisdictionTags": [
      "Swiss FADP Ready",
      "UAE / GCC In-Region",
      "NVIDIA H100 / H200 TEE",
      "Zero External Egress"
    ],
    "ctaSubject": "Sovereign & Confidential AI Deployment Inquiry",
    "ctaLabel": "Request Architecture Briefing",
    "contextSection": {
      "heading": "Why policy-only privacy",
      "accent": "fails regulated teams.",
      "lead": "Standard enterprise API tiers offer contractual zero-data-retention clauses, but prompts, documents, and model outputs still traverse multi-tenant infrastructure outside your jurisdiction and remain readable in plaintext to the cloud operator.",
      "failureModes": [
        {
          "label": "01 · Trust Boundary",
          "title": "Contractual promises vs. cryptographic proof",
          "detail": "A DPA tells you what a vendor agrees not to do. Hardware attestation proves cryptographically what code is running inside the enclave and guarantees the host OS and hypervisor cannot inspect memory."
        },
        {
          "label": "02 · Cross-Border Exposure",
          "title": "Jurisdictional drift under Swiss FADP & GCC rules",
          "detail": "Routing sensitive client, clinical, legal, or financial data through US-hosted inference endpoints triggers cross-border transfer assessments, sub-processor reviews, and procurement stalls."
        },
        {
          "label": "03 · Cost & Lock-In",
          "title": "Unpredictable per-token API spend at scale",
          "detail": "High-volume document analysis, RAG, and batch agent workloads quickly outgrow per-token API pricing while leaving your core workflows coupled to a single upstream model provider."
        }
      ]
    },
    "architectureSection": {
      "heading": "Reference deployment",
      "accent": "architectures.",
      "intro": "We design and deploy the exact isolation boundary your threat model requires—from cryptographically attested TEE enclaves to dedicated regional GPU clusters and air-gapped local appliances.",
      "patterns": [
        {
          "code": "ARCH-01",
          "title": "Hardware-Attested Confidential Inference (TEE)",
          "summary": "End-to-end encrypted inference where TLS terminates inside an attested CPU+GPU confidential computing boundary, preventing host administrators, cloud providers, and hypervisors from reading prompts or KV caches.",
          "diagram": [
            "Client / Internal Gateway",
            "  ├─ 1. Fetch & verify Intel TDX / AMD SEV-SNP + NVIDIA CC attestation quote",
            "  ├─ 2. Pin enclave public key -> establish attested TLS inside enclave",
            "  └─ 3. Encrypted prompt -> Confidential H100/H200 GPU -> encrypted stream"
          ],
          "specs": [
            "Intel TDX or AMD SEV-SNP confidential VM paired with NVIDIA H100/H200 Confidential Computing",
            "Client-side attestation verification before payload release (pinned measurements & reproducible builds)",
            "OpenAI-compatible API gateway terminating TLS strictly inside the enclave boundary"
          ],
          "guarantees": [
            "Zero plaintext prompt, response, or KV-cache visibility to the host OS or cloud operator",
            "Cryptographic proof of exact container/model image measurements on every session",
            "Drop-in compatibility with existing OpenAI SDKs and internal agent frameworks"
          ]
        },
        {
          "code": "ARCH-02",
          "title": "Dedicated In-Region GPU Clusters (Switzerland & UAE/GCC)",
          "summary": "Single-tenant H100/H200 inference clusters pinned strictly inside Swiss or UAE/GCC data centers—giving your teams frontier open-weight models with hard network egress controls.",
          "diagram": [
            "Enterprise VPC / PrivateLink (CH or UAE/GCC)",
            "  ├─ Auth & Policy Proxy (OIDC/SAML, per-team quotas, PII redaction hooks)",
            "  ├─ High-Throughput Serving (vLLM / SGLang, tensor-parallel H100/H200)",
            "  └─ Local Audit Sink (immutable metadata logs, zero external telemetry)"
          ],
          "specs": [
            "Deployed in Swiss colocation/cloud or UAE/GCC regions (e.g., AWS me-central-1, Azure UAE, local sovereign DC)",
            "Dedicated vLLM / SGLang inference nodes with prefix caching, structured outputs, and failover",
            "Private networking (VPC peering / WireGuard / PrivateLink) with strict outbound firewall rules"
          ],
          "guarantees": [
            "100% in-country data residency for prompts, embeddings, vector stores, and logs",
            "Predictable fixed-capacity economics for high-throughput interactive and batch workloads",
            "Full customer ownership of infrastructure-as-code (Terraform/Ansible) and model weights"
          ]
        },
        {
          "code": "ARCH-03",
          "title": "Hybrid & Air-Gapped On-Premises Batch + Local Inference",
          "summary": "Self-hosted GPU queues and offline inference appliances for R&D labs, legal archives, and field environments where data cannot touch any external network.",
          "diagram": [
            "On-Premises LAN / Air-Gapped Enclave",
            "  ├─ Sparehour Queue Controller (scoped tokens, job scheduling, retries)",
            "  ├─ Heterogeneous GPU Pool (on-prem NVIDIA/AMD racks + workstation GPUs)",
            "  └─ llm-stick Bootable Appliance (zero-install offline inference node)"
          ],
          "specs": [
            "Built on Autonomica's open-source Sparehour batch queue and llm-stick bootable inference image",
            "Supports mixed NVIDIA, AMD, and CPU nodes without proprietary cluster lock-in",
            "Offline artifact provisioning for weights, tokenizers, and container registries"
          ],
          "guarantees": [
            "Zero external network dependency once provisioned",
            "High utilization across existing hardware before committing to new GPU capex",
            "Open-source core components you can inspect, fork, and maintain internally"
          ]
        }
      ]
    },
    "matrixSection": {
      "label": "Jurisdictional & Compliance Controls",
      "heading": "Engineered for Swiss & GCC",
      "accent": "data governance.",
      "intro": "We deliver the technical architecture, network isolation, encryption boundaries, and audit documentation your CISO, DPO, and legal counsel need to sign off on production AI.",
      "columns": [
        "Regime / Domain",
        "Primary Engineering Requirement",
        "Implemented Technical Controls"
      ],
      "rows": [
        {
          "category": "Switzerland (nFADP / FINMA-aligned)",
          "scope": "Strict control over cross-border transfers, processing transparency, and financial-sector outsourcing hygiene.",
          "controls": "Swiss-pinned compute or hardware-attested TEEs; zero third-party model telemetry; customer-managed encryption keys; full processing & access audit trail."
        },
        {
          "category": "UAE (PDPL / DIFC / ADGM)",
          "scope": "In-country data residency for regulated workloads, lawful purpose limitation, and verifiable processor boundaries.",
          "controls": "Dedicated UAE region deployment (e.g., me-central-1 / UAE North / local DC); private VPC ingress; role-scoped API keys; deterministic retention & purge policies."
        },
        {
          "category": "GCC Public & Regulated Enterprise",
          "scope": "National data sovereignty, air-gapped or single-tenant isolation, and zero foreign-jurisdiction dependencies.",
          "controls": "Self-hosted open-weight model stack; offline weight mirroring; hardened container images; reproducible Terraform/Ansible handoff with zero SaaS control plane."
        },
        {
          "category": "Multi-Entity & Cross-Border Groups",
          "scope": "Shared internal AI platform serving both Swiss HQ and UAE/GCC regional entities without mixing tenant data.",
          "controls": "Region-pinned inference endpoints behind a unified policy router; per-entity encryption contexts, quotas, and isolated vector indices."
        }
      ],
      "footnote": "Note: Autonomica provides engineering architecture, implementation, and technical control documentation to support your internal compliance and legal sign-off. Legal certification remains the responsibility of your counsel and auditors."
    },
    "proofSection": {
      "heading": "Built on open infrastructure",
      "accent": "we actually run.",
      "intro": "We don't pitch slideware. Our enterprise sovereign deployments draw directly from the self-hosted inference and distributed compute tools we build and operate in the open.",
      "items": [
        {
          "name": "Sparehour",
          "href": "/sparehour",
          "kind": "Open-Source Batch GPU Queue",
          "description": "Self-hosted controller and worker queue for running large AI batch jobs across owned NVIDIA/AMD hardware and rented GPUs with scoped tokens and zero SaaS dependency."
        },
        {
          "name": "llm-stick",
          "href": "https://github.com/autonomica-xyz/llm-stick",
          "external": true,
          "kind": "Bootable Local Inference Appliance",
          "description": "Bootable USB Linux image that turns spare x86 hardware into a dedicated, offline-capable local LLM inference server in minutes."
        },
        {
          "name": "Sovereign Agents",
          "href": "https://sovereignagents.ai/",
          "external": true,
          "kind": "Cryptographic Agent Identity",
          "description": "Research and tooling for autonomous agents that control their own cryptographic keys and verify counterparty claims without centralized gatekeepers."
        }
      ]
    },
    "engagementSection": {
      "heading": "How we work",
      "accent": "with your team.",
      "intro": "Fixed-scope engineering engagements with clean handoff, complete infrastructure-as-code, and zero vendor lock-in.",
      "models": [
        {
          "code": "ENG-01",
          "name": "Sovereign Architecture & Threat-Model Sprint",
          "duration": "2 weeks",
          "fit": "CISOs, CTOs, and platform teams deciding between TEE inference, regional dedicated GPUs, and on-prem clusters.",
          "deliverables": [
            "Jurisdictional & threat-model blueprint (CH / UAE / GCC)",
            "GPU sizing, latency/throughput benchmarks, and TCO model vs. API spend",
            "Model selection shortlist (open-weight accuracy eval on your domain tasks)",
            "Security & compliance control pack ready for internal sign-off"
          ]
        },
        {
          "code": "ENG-02",
          "name": "Production Sovereign AI Deployment",
          "duration": "4–6 weeks",
          "fit": "Enterprises ready to stand up a production confidential or in-region inference platform for internal teams and applications.",
          "deliverables": [
            "Hardened TEE or dedicated regional H100/H200 inference cluster via IaC",
            "OpenAI-compatible gateway with SSO/OIDC, quotas, and audit logging",
            "Attestation verification client/middleware (for TEE deployments)",
            "Load testing, failover drills, runbooks, and full engineering handoff"
          ]
        },
        {
          "code": "ENG-03",
          "name": "Managed Operations & Attestation Retainer",
          "duration": "Quarterly / Ongoing",
          "fit": "Lean internal teams that want continuous model upgrades, kernel/TEE patching, and throughput tuning without hiring a full ML infra team.",
          "deliverables": [
            "New open-weight model evaluations and zero-downtime rollouts",
            "Continuous attestation measurement verification & security patching",
            "vLLM / SGLang quantization and KV-cache performance tuning",
            "Direct Slack/engineering escalation channel with Autonomica engineers"
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "What is the difference between a zero-data-retention API and hardware-attested TEE inference?",
        "answer": "A zero-data-retention API is a legal promise: the provider still receives your prompts in plaintext on servers they control. Hardware-attested TEE inference uses CPU and GPU hardware isolation (Intel TDX / AMD SEV-SNP plus NVIDIA H100/H200 Confidential Computing) so memory is encrypted in hardware and the host OS cannot inspect payloads. Your client cryptographically verifies the enclave's attestation quote before sending any sensitive data."
      },
      {
        "question": "Can open-weight models match frontier proprietary models for enterprise workloads?",
        "answer": "For structured extraction, RAG synthesis, code generation, compliance triage, and domain-specific reasoning, current open-weight models running on H100/H200 hardware match or closely approach proprietary APIs—especially when paired with domain retrieval, constrained decoding, and verification passes. During our architecture sprint, we benchmark candidate open-weight models directly on your representative tasks so you make the decision on real accuracy numbers."
      },
      {
        "question": "Where can the GPU infrastructure be hosted for Swiss and UAE/GCC residency?",
        "answer": "We deploy wherever your data-residency policy requires: Swiss data centers and sovereign clouds, UAE/GCC regional clouds (including AWS me-central-1 in the UAE or Azure UAE regions), dedicated bare-metal GPU hosts in-region, or your own on-premises server racks."
      },
      {
        "question": "What is the performance overhead of NVIDIA H100/H200 Confidential Computing?",
        "answer": "On H100 and H200 GPUs, the bulk of transformer matrix multiplication stays inside protected GPU HBM, so steady-state token generation overhead is typically modest (single-digit to low double-digit percent depending on batch size and PCIe transfer frequency). We benchmark exact time-to-first-token and tokens-per-second for your target context lengths before finalizing cluster sizing."
      },
      {
        "question": "Do we own the infrastructure code and avoid vendor lock-in?",
        "answer": "Yes. Every deployment is delivered as clean Infrastructure-as-Code (Terraform, Ansible, container specs, and runbooks) inside your own cloud accounts or on-premises environment. There is no proprietary Autonomica SaaS control plane required to keep your cluster running."
      },
      {
        "question": "Can we connect existing internal apps, Copilot-style tools, or AI agents to the cluster?",
        "answer": "Yes. We expose a standard OpenAI-compatible API endpoint inside your private network, complete with per-team API keys, rate/token quotas, and structured JSON output support—so internal apps, coding assistants, and agent workflows switch over by changing a base URL."
      },
      {
        "question": "How fast can we go from initial briefing to a live pilot endpoint?",
        "answer": "A scoped architecture sprint takes 2 weeks, and a hardened production in-region or TEE inference deployment typically goes live in 4–6 weeks depending on your internal procurement and network-peering lead times."
      }
    ]
  },
  "ai-agents": {
    "slug": "ai-agents",
    "path": "/services/ai-agents",
    "shortTitle": "Production AI Agent Systems",
    "navLabel": "AI Agents",
    "seoTitle": "Production AI Agent Systems & Operational Automation - Autonomica",
    "seoDescription": "Build production autonomous AI agent pipelines for engineering, ops, research, and revenue workflows—with strict capability guardrails, durable queues, full audit trails, and measurable ROI.",
    "serviceType": "Production AI Agent Systems and Operational Automation",
    "areaServed": [
      "Switzerland",
      "United Arab Emirates",
      "Gulf Cooperation Council",
      "Global"
    ],
    "eyebrow": "Autonomous Operations · Guardrailed Production Systems",
    "heroTitleLine1": "Production AI agents,",
    "heroTitleAccent": "with real guardrails.",
    "heroSubtitle": "We build and harden autonomous agent systems for engineering, operations, research, and back-office workflows—combining scoped capability boundaries, durable job queues, immutable audit trails, and evaluation harnesses so agents ship real work safely.",
    "jurisdictionTags": [
      "Scoped Autonomy",
      "Full Audit Trails",
      "Durable Multi-Agent Queues",
      "Measurable ROI"
    ],
    "ctaSubject": "Production AI Agent Systems Inquiry",
    "ctaLabel": "Scope an Agent System",
    "contextSection": {
      "heading": "Why most enterprise agent",
      "accent": "pilots stall in demo mode.",
      "lead": "Spinning up a chatbot with tool access takes an afternoon. Operating an agent fleet that touches real repositories, tickets, CRMs, or internal databases without silently corrupting state is a distributed systems engineering problem.",
      "failureModes": [
        {
          "label": "01 · Unguarded Blast Radius",
          "title": "Over-privileged tools and missing approval boundaries",
          "detail": "Giving an LLM raw write credentials without separating reversible reads from irreversible external actions (emails, payments, production deploys, deletions) turns a single hallucination into an incident."
        },
        {
          "label": "02 · Fragile Execution",
          "title": "Loops, partial writes, and silent timeouts",
          "detail": "Naive agent loops crash mid-task, duplicate side effects on retry, burn runaway token budgets, and leave no structured state for an operator to inspect or resume."
        },
        {
          "label": "03 · Zero Observability",
          "title": "No audit log, no regression evals, no proof of ROI",
          "detail": "When an agent makes a bad call, teams have no deterministic trace of what it saw, why it acted, or how to prevent the regression on the next model or prompt update."
        }
      ]
    },
    "architectureSection": {
      "heading": "Production agent",
      "accent": "architecture patterns.",
      "intro": "Autonomica runs its own code, operations, and research pipelines on autonomous agents every day. We bring those exact battle-tested control planes and safety patterns into your enterprise environment.",
      "patterns": [
        {
          "code": "AGENT-01",
          "title": "Scoped Autonomy & Policy-Enforced Tool Boundaries",
          "summary": "Every tool call passes through a deterministic policy layer that separates read-only investigation, reversible drafts, and irreversible side effects requiring explicit human approval.",
          "diagram": [
            "Agent Planner / Worker",
            "  ├─ Read Tools (search, query, diff) -> Auto-approved + rate-limited",
            "  ├─ Reversible Writes (PRs, drafts, staging) -> Schema + sandbox validated",
            "  └─ Irreversible Actions (send, deploy, pay) -> Approval gate + idempotency key"
          ],
          "specs": [
            "Strict JSON Schema validation and parameter sanitization at every tool boundary",
            "Least-privilege scoped tokens per agent role (no shared superuser credentials)",
            "Human-in-the-loop approval cards only for high-impact or irreversible transitions"
          ],
          "guarantees": [
            "Agents cannot bypass approval boundaries via prompt injection or malformed tool args",
            "Automatic rollback hooks when post-action verification checks fail",
            "Clear operational ownership between autonomous execution and human escalation"
          ]
        },
        {
          "code": "AGENT-02",
          "title": "Durable Multi-Agent Orchestration & Control Planes",
          "summary": "Queue-backed task execution across specialized agents with idempotent retries, hard cost/time ceilings, and a unified operator dashboard.",
          "diagram": [
            "Triggers (Webhooks / Cron / Slack / API)",
            "  ├─ Durable Job Queue (dedupe keys, priorities, token & time budgets)",
            "  ├─ Specialist Agent Workers (code, research, ops, verification)",
            "  └─ Operator Control Plane (live status, pause/kill switch, escalation inbox)"
          ],
          "specs": [
            "Architecture informed by Autonomica's Workqueue, OpenCode Orchestrator, and Clanker Control",
            "Idempotent state machines so crashed or retried jobs never duplicate external actions",
            "Per-task cost caps, loop detection, and dead-letter queues for clean recovery"
          ],
          "guarantees": [
            "Predictable unit economics per completed workflow",
            "Zero lost jobs across restarts, rate limits, or upstream API hiccups",
            "One operator can supervise an entire fleet of specialist agents from a single surface"
          ]
        },
        {
          "code": "AGENT-03",
          "title": "Full-Trace Observability & Continuous Evaluation",
          "summary": "Every reasoning step, retrieved document, tool call, and output diff is logged in structured form and continuously tested against golden production traces.",
          "diagram": [
            "Production Agent Run",
            "  ├─ Structured Trace Log (inputs, context hash, tool calls, diffs, latency, cost)",
            "  ├─ Verifier Pass (deterministic assertions + adversarial reviewer model)",
            "  └─ Golden Eval Suite (CI regression gate before prompt or model upgrades)"
          ],
          "specs": [
            "Immutable audit logs suitable for regulated enterprise review and post-incident forensics",
            "Automated verifier/reviewer patterns that catch errors before outputs reach users",
            "Before/after throughput, cycle-time, and error-rate dashboards tied to business KPIs"
          ],
          "guarantees": [
            "Every agent decision is reproducible and auditable down to the exact context snapshot",
            "Prompt and model upgrades ship with confidence instead of silent quality regressions",
            "Transparent ROI tracking from week one of production rollout"
          ]
        }
      ]
    },
    "matrixSection": {
      "label": "Operational Domains",
      "heading": "Where autonomous agents",
      "accent": "deliver measurable ROI.",
      "intro": "We focus on high-frequency, high-friction operational workflows where clear acceptance criteria let agents run autonomously while escalating only genuine judgment calls.",
      "columns": [
        "Operational Domain",
        "Autonomous Agent Workflow",
        "Guardrail & Verification Pattern"
      ],
      "rows": [
        {
          "category": "Engineering & DevOps",
          "scope": "Automated dependency/security patching, PR review & lint fixes, CI failure triage, infrastructure drift checks, and release verification.",
          "controls": "Sandboxed branches, mandatory test/typecheck/build gates, PR-only writes, and human or policy-gated production deploys."
        },
        {
          "category": "Research & Due Diligence",
          "scope": "Continuous market/regulatory monitoring, structured dossier generation, multi-source fact synthesis, and technical literature extraction.",
          "controls": "Mandatory source URL/citation binding, secondary adversarial fact-checker pass, and explicit confidence/gap flags."
        },
        {
          "category": "Revenue & Growth Operations",
          "scope": "Search Console & analytics ingestion, technical SEO/content remediation, structured lead enrichment, and multi-channel campaign drafting.",
          "controls": "Draft-first external messaging gates, strict brand/disclosure rules, and automated UTM/attribution verification."
        },
        {
          "category": "Back-Office & Compliance Triage",
          "scope": "Document classification, policy-gap extraction, vendor questionnaire pre-fill, and structured ticket routing across ERP/CRM tools.",
          "controls": "Schema-validated field outputs, PII redaction or sovereign TEE inference, and full decision audit logs."
        }
      ]
    },
    "proofSection": {
      "heading": "Tested inside our own",
      "accent": "agent-run lab first.",
      "intro": "Parts of Autonomica already run on autonomous agents—code, operations, and deploys. These open-source systems show how we think about multi-agent infrastructure.",
      "items": [
        {
          "name": "OpenCode Orchestrator",
          "href": "https://github.com/autonomica-xyz/opencode-orchestrator",
          "external": true,
          "kind": "Multi-Machine Coding Agent Fleet",
          "description": "Run and coordinate autonomous coding agents across multiple machines from one terminal or drive them programmatically from a supervising agent."
        },
        {
          "name": "Clanker Control",
          "href": "https://github.com/autonomica-xyz/clanker-control",
          "external": true,
          "kind": "Live Agent Control Plane",
          "description": "Unified operator interface showing live agent sessions across machines, enabling direct intervention, broadcasting, and status supervision."
        },
        {
          "name": "Workqueue",
          "href": "https://github.com/autonomica-xyz/workqueue",
          "external": true,
          "kind": "Durable Agent Job Queue",
          "description": "Lightweight job queue where agents and scripts enqueue work and the right specialized worker picks it up cleanly."
        },
        {
          "name": "Nostr AI Swarm",
          "href": "https://github.com/autonomica-xyz/nostr-ai-swarm",
          "external": true,
          "kind": "Adversarial Multi-Agent Deliberation",
          "description": "Specialized agents with distinct roles debate, critique, and cross-check answers before producing a final recommendation."
        }
      ]
    },
    "engagementSection": {
      "heading": "Engagement",
      "accent": "models.",
      "intro": "Start with a high-leverage workflow audit or move straight into building a hardened production agent pipeline inside your infrastructure.",
      "models": [
        {
          "code": "ENG-01",
          "name": "Workflow & Autonomy Audit",
          "duration": "1–2 weeks",
          "fit": "Engineering and operations leaders identifying which workflows will yield real ROI vs. brittle automation.",
          "deliverables": [
            "Ranked map of 3–5 candidate workflows with ROI and risk scoring",
            "Tool-permission & approval-boundary specification per workflow",
            "Target architecture (models, queues, observability, sovereign vs. API)",
            "Concrete implementation plan and acceptance benchmarks"
          ]
        },
        {
          "code": "ENG-02",
          "name": "Production Agent Build & Hardening",
          "duration": "4–8 weeks",
          "fit": "Teams ready to ship a production autonomous workflow into live operations with guardrails and evals.",
          "deliverables": [
            "End-to-end agent system integrated with your repos, APIs, or internal tools",
            "Policy engine, approval gates, idempotent queue, and cost/loop caps",
            "Structured audit logging + automated regression evaluation suite",
            "Operator runbook and full source-code handoff to your team"
          ]
        },
        {
          "code": "ENG-03",
          "name": "Agent Fleet Operations & Eval Retainer",
          "duration": "Quarterly / Ongoing",
          "fit": "Organizations scaling from one successful agent workflow to a multi-department autonomous operations fleet.",
          "deliverables": [
            "Continuous failure-mode root-cause fixes and guardrail tightening",
            "Model routing upgrades as newer/cheaper models release",
            "Expansion of eval suites from live production edge cases",
            "New workflow onboarding on top of the shared control plane"
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "How do you prevent AI agents from taking destructive or unauthorized actions?",
        "answer": "We enforce capability boundaries in deterministic code outside the LLM, never via prompt instructions alone. Read operations, reversible drafts/PRs, and irreversible actions (sending external messages, deploying to production, modifying financial records, deleting data) are strictly separated. Irreversible calls require explicit human approval or pre-authorized policy rules with idempotency keys."
      },
      {
        "question": "Can these agent systems run on our sovereign or self-hosted models instead of public APIs?",
        "answer": "Yes. Our agent architectures are model-agnostic and speak standard OpenAI-compatible interfaces. They can run entirely against your Swiss or UAE/GCC sovereign H100/H200 clusters, TEE endpoints, or hybrid setups where sensitive data stays local."
      },
      {
        "question": "How do you defend against prompt injection when agents read untrusted external data?",
        "answer": "We treat all external documents, emails, web pages, and ticket bodies as untrusted data. Combined with strict schema validation, read/write privilege separation, domain allowlists, and secondary verifier checks, injected instructions inside external text cannot escalate permissions or trigger unauthorized write tools."
      },
      {
        "question": "Which agent frameworks do you use?",
        "answer": "We prefer clean, debuggable TypeScript, Python, or Rust state machines and explicit tool routers over bloated black-box abstractions. That keeps latency low, makes traces trivial to audit, and ensures your internal engineers can read and maintain every line after handoff."
      },
      {
        "question": "How do you measure whether an agent system is actually working?",
        "answer": "Before writing production code, we define concrete acceptance metrics—such as task completion rate without human intervention, cycle-time reduction, precision/recall on a golden test set, and cost per completed task—and instrument them directly in the control plane."
      },
      {
        "question": "What happens when an upstream model or internal API changes?",
        "answer": "Every production agent ships with a versioned regression evaluation suite built from real workflow traces. Before switching model versions or modifying prompts, CI runs the eval suite so regressions are caught automatically rather than in production."
      },
      {
        "question": "Do we need a large internal AI team to operate the agents after handoff?",
        "answer": "No. We design agent systems around the constraint of lean supervision: clear operator dashboards, actionable escalations only when human judgment is genuinely required, and clean IaC/runbooks that any competent software or DevOps engineer can maintain."
      }
    ]
  },
  "applied-ai-engineering": {
    "slug": "applied-ai-engineering",
    "path": "/services/applied-ai-engineering",
    "shortTitle": "Applied AI Engineering",
    "navLabel": "Applied AI",
    "seoTitle": "Applied AI Engineering & Rapid Prototyping to Production - Autonomica",
    "seoDescription": "Senior applied AI engineering for custom LLM pipelines, verifiable retrieval systems, cost-optimized model routing, and hardware-constrained local AI—from rapid prototype to production.",
    "serviceType": "Applied AI Engineering and Custom LLM Systems",
    "areaServed": [
      "Switzerland",
      "United Arab Emirates",
      "Gulf Cooperation Council",
      "Global"
    ],
    "eyebrow": "Systems Engineering · Prototype to Production",
    "heroTitleLine1": "Applied AI engineering,",
    "heroTitleAccent": "built to ship.",
    "heroSubtitle": "Bridge the gap between a fragile notebook demo and a fast, accurate, cost-controlled production AI system. We engineer custom LLM pipelines, verifiable retrieval & extraction systems, and hardware-constrained local AI with full source-code ownership.",
    "jurisdictionTags": [
      "Custom LLM Pipelines",
      "Verifiable Retrieval",
      "Edge & Local AI",
      "Full Code Ownership"
    ],
    "ctaSubject": "Applied AI Engineering Inquiry",
    "ctaLabel": "Discuss Your System",
    "contextSection": {
      "heading": "Why notebook prototypes",
      "accent": "break in production.",
      "lead": "Getting an LLM to work on five cherry-picked examples is easy. Shipping a system that hits strict accuracy, latency, and unit-cost targets across messy real-world documents and thousands of daily requests requires disciplined systems engineering.",
      "failureModes": [
        {
          "label": "01 · Unverified Outputs",
          "title": "Hallucinations buried in plausible prose",
          "detail": "Naive RAG pipelines dump noisy chunks into a prompt and trust the output. Without hybrid retrieval, citation binding, and automated verification passes, domain experts stop trusting the tool."
        },
        {
          "label": "02 · Runaway Latency & Cost",
          "title": "Frontier models used for every trivial step",
          "detail": "Sending every classification, extraction, and routing step to the largest model balloons latency and API bills by 5–10x compared to a tiered, schema-constrained pipeline."
        },
        {
          "label": "03 · No Evaluation Loop",
          "title": "Prompt tweaking by intuition instead of data",
          "detail": "Without a golden evaluation dataset and automated scoring, fixing one edge case silently breaks three others—trapping teams in endless manual QA."
        }
      ]
    },
    "architectureSection": {
      "heading": "Core engineering",
      "accent": "capabilities.",
      "intro": "We build across the full applied AI stack—from high-precision retrieval and adversarial verification to low-level Rust/Python inference tooling and offline local deployments.",
      "patterns": [
        {
          "code": "ENG-A1",
          "title": "Grounded Retrieval & Adversarial Verification Pipelines",
          "summary": "High-precision document ingestion, hybrid search, and multi-pass verification designed for technical, legal, financial, and scientific corpora where errors are costly.",
          "diagram": [
            "Raw Corpus (PDFs / Tables / Code / Databases)",
            "  ├─ Structure-Aware Ingestion + Hybrid Index (BM25 + dense vectors + metadata)",
            "  ├─ Citation-Bound Synthesis (every claim linked to exact source span)",
            "  └─ Adversarial Verifier Pass (small specialist model attempts to disprove claims)"
          ],
          "specs": [
            "Layout-aware parsing for complex PDFs, tables, filings, and technical specifications",
            "Hybrid lexical + semantic retrieval with reranking and strict metadata ACL filtering",
            "Secondary disprover/verifier passes inspired by our small-model vulnerability research"
          ],
          "guarantees": [
            "Traceable inline citations down to document, section, and page/span",
            "Explicit abstention when source evidence is missing or contradictory",
            "Document-level access control enforced before chunks ever enter model context"
          ]
        },
        {
          "code": "ENG-A2",
          "title": "Tiered Model Routing, Structured Extraction & Batch Scale",
          "summary": "Match each subtask to the smallest, fastest model that passes your accuracy bar—and offload bulk processing to self-hosted GPU queues to slash unit costs.",
          "diagram": [
            "Incoming Request / Document Batch",
            "  ├─ Fast Router & Classifier (small local or low-latency model)",
            "  ├─ Schema-Constrained Extraction (strict JSON / grammar-guided decoding)",
            "  └─ Batch Queue Offload (Sparehour across owned/rented GPUs) or Frontier Fallback"
          ],
          "specs": [
            "Constrained JSON decoding and Pydantic/TypeScript schema enforcement with automatic repair",
            "Tiered routing between compact specialist models and frontier reasoning models",
            "Self-hosted batch processing via Sparehour for large backfills and nightly jobs"
          ],
          "guarantees": [
            "Deterministic, strongly typed outputs ready for downstream databases and APIs",
            "Major reduction in per-document cost and p95 latency vs. single-model pipelines",
            "Provider redundancy with clean fallback across open-weight and commercial endpoints"
          ]
        },
        {
          "code": "ENG-A3",
          "title": "Hardware-Constrained, Edge & Local AI Engineering",
          "summary": "Quantized models, Rust/C++/Python runtimes, and bootable local inference appliances engineered for environments with strict hardware, bandwidth, or privacy constraints.",
          "diagram": [
            "Target Hardware (Workstation / Edge Server / Air-Gapped Appliance)",
            "  ├─ Quantized Model Packaging (GGUF / FP8 / AWQ benchmarked for quality delta)",
            "  ├─ Low-Overhead Runtime (llama.cpp / vLLM / Rust worker binary)",
            "  └─ Local Health, Queueing & Deterministic Packaging (llm-stick / systemd / containers)"
          ],
          "specs": [
            "Hands-on experience shipping Rust/Python local AI tools, llm-stick, and Sparehour workers",
            "Quantization accuracy vs. memory-footprint benchmarking on your exact target hardware",
            "Offline-first packaging with reproducible builds and minimal runtime dependencies"
          ],
          "guarantees": [
            "Runs reliably on constrained local GPUs or CPU-only nodes without cloud dependency",
            "Predictable memory ceilings and thermal/throughput stability under sustained load",
            "Clean, inspectable codebase handed directly to your internal engineering team"
          ]
        }
      ]
    },
    "matrixSection": {
      "label": "Prototype to Production",
      "heading": "What separates a demo from",
      "accent": "a production AI system.",
      "intro": "Every applied AI system we ship is engineered against a concrete production readiness bar before handoff.",
      "columns": [
        "Engineering Dimension",
        "Fragile Prototype",
        "Autonomica Production Standard"
      ],
      "rows": [
        {
          "category": "Evaluation & Quality",
          "scope": "Manual spot-checks on 5–10 prompts with subjective 'looks good' sign-off.",
          "controls": "Versioned golden dataset, automated precision/recall/faithfulness scorers, and CI regression gates."
        },
        {
          "category": "Output Reliability",
          "scope": "Unstructured text parsed with brittle regexes that break on formatting drift.",
          "controls": "Grammar/schema-constrained JSON outputs, typed validation, and deterministic fallback paths."
        },
        {
          "category": "Latency & Unit Cost",
          "scope": "Single frontier model called sequentially with uncached prompts and no budgets.",
          "controls": "Tiered model routing, prompt/prefix caching, parallelized tool calls, and batch queue offloading."
        },
        {
          "category": "Security & Access Control",
          "scope": "Shared index with no document ACLs and raw user input interpolated into prompts.",
          "controls": "Pre-retrieval ACL filtering, untrusted-input isolation, audit logs, and sovereign/TEE deployment option."
        },
        {
          "category": "Maintainability",
          "scope": "Opaque notebook or framework glue nobody on your team wants to touch.",
          "controls": "Clean TypeScript, Python, or Rust codebase, automated tests, IaC, and full ownership handoff."
        }
      ]
    },
    "proofSection": {
      "heading": "Public engineering work",
      "accent": "you can inspect today.",
      "intro": "Judge our engineering bar by real code in the open—from bootable inference appliances and distributed GPU queues to Rust workers and multi-model verification.",
      "items": [
        {
          "name": "llm-stick",
          "href": "https://github.com/autonomica-xyz/llm-stick",
          "external": true,
          "kind": "Bootable Inference Appliance",
          "description": "Turns any spare computer into a ready-to-run local LLM inference server off a USB stick—hardened build scripts, automated checks, and zero cloud dependency."
        },
        {
          "name": "Sparehour",
          "href": "/sparehour",
          "kind": "Self-Hosted GPU Batch Queue",
          "description": "Python controller and worker queue designed to saturate heterogeneous owned and rented GPUs for high-throughput batch inference."
        },
        {
          "name": "Hench",
          "href": "/hench",
          "kind": "Edge Device & Rust Worker",
          "description": "Android and Rust desktop worker (hench-cli) with cryptographic signature verification, strict SSRF/input validation, and deterministic state persistence."
        }
      ]
    },
    "engagementSection": {
      "heading": "Engagement",
      "accent": "models.",
      "intro": "Move fast without accumulating throwaway demo debt. Every engagement ends with working software, automated evals, and full source-code ownership.",
      "models": [
        {
          "code": "ENG-01",
          "name": "Feasibility & Working Prototype Sprint",
          "duration": "2–3 weeks",
          "fit": "Product and engineering leaders validating whether an AI capability can hit real accuracy and cost targets on proprietary data.",
          "deliverables": [
            "Working end-to-end prototype running on your representative dataset",
            "Quantitative evaluation benchmark across candidate models and pipelines",
            "Latency, unit-cost, and infrastructure sizing analysis",
            "Clear go / no-go architecture recommendation for production"
          ]
        },
        {
          "code": "ENG-02",
          "name": "Production System Engineering & Handoff",
          "duration": "4–8 weeks",
          "fit": "Teams turning a validated concept—or rescuing a stalled internal pilot—into a hardened production service.",
          "deliverables": [
            "Production-grade pipeline (TypeScript / Python / Rust) with full test coverage",
            "Automated evaluation harness, observability, and cost/latency telemetry",
            "Deployment automation (cloud, sovereign in-region, or on-premises)",
            "Documentation and pairing sessions for seamless internal team handoff"
          ]
        },
        {
          "code": "ENG-03",
          "name": "Embedded Applied AI Engineering Pod",
          "duration": "Monthly / Quarterly",
          "fit": "Fast-moving organizations shipping an AI product roadmap that need senior systems engineers working directly alongside their team.",
          "deliverables": [
            "Direct PRs, architecture reviews, and production shipping in your repos",
            "Continuous accuracy tuning, model upgrades, and inference cost optimization",
            "Knowledge transfer and engineering bar-raising across your internal squad"
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "We already have an internal prototype that works 70% of the time. Can you harden it for production?",
        "answer": "Yes—this is one of our most common engagements. We start by instrumenting a golden evaluation dataset on your real failure cases, then systematically fix retrieval quality, schema enforcement, verification passes, and latency/cost bottlenecks until the system clears your production reliability bar."
      },
      {
        "question": "Who owns the code, prompts, evaluation datasets, and fine-tuned weights?",
        "answer": "You do, 100%. Everything we build for your engagement lives in your repositories and infrastructure with zero proprietary licensing lock-in."
      },
      {
        "question": "Can you work with sensitive proprietary data under NDA and strict access controls?",
        "answer": "Yes. We regularly work inside customer-controlled VPCs, Swiss or UAE/GCC cloud environments, and self-hosted infrastructure so proprietary documents and production datasets never leave your security boundary."
      },
      {
        "question": "Do you build custom fine-tuned models or focus on prompting and retrieval?",
        "answer": "We choose the simplest technique that hits your accuracy, latency, and cost targets. In most enterprise systems, structure-aware retrieval, constrained decoding, tiered routing, and verification passes outperform premature fine-tuning. When domain style, specialized extraction, or ultra-low-latency small models genuinely justify fine-tuning or distillation, we build the training and evaluation pipeline cleanly."
      },
      {
        "question": "What programming languages and stacks do you build in?",
        "answer": "Our production work is primarily in TypeScript/Next.js, Python (FastAPI, vLLM, PyTorch), and Rust for high-performance workers, CLI tools, and low-overhead edge/local runtimes."
      },
      {
        "question": "How do you keep AI systems maintainable once your engagement wraps up?",
        "answer": "We avoid fragile low-code graphs and unnecessary framework layers. You get standard idiomatic code, typed interfaces, automated tests, a reproducible evaluation suite, and pairing sessions with your engineers so your team owns the system completely."
      },
      {
        "question": "Can an applied AI engagement combine with Sovereign AI or AI Agents?",
        "answer": "Yes. Many enterprise clients pair a custom verifiable retrieval or extraction pipeline with a sovereign Swiss or UAE/GCC inference deployment, or wrap it inside a guardrailed autonomous agent workflow."
      }
    ]
  }
} as Record<ServiceSlug, ServicePageData>

export const SERVICE_LIST: ServicePageData[] = [
  SERVICE_PAGES["sovereign-ai"],
  SERVICE_PAGES["ai-agents"],
  SERVICE_PAGES["applied-ai-engineering"],
]

export function getServicesIndexMarkdown(): string {
  const lines = [
    "# Enterprise AI Services — Autonomica",
    "",
    "> Applied AI engineering, sovereign & confidential AI deployments, and production autonomous agent systems for Swiss, UAE/GCC, and global enterprise teams.",
    "",
    "Autonomica is an AI research lab that builds and operates autonomous agent fleets, self-hosted GPU queues, and local inference infrastructure in production. We bring those same systems directly to enterprise engineering, security, and leadership teams.",
    "",
    "## Service Lines",
    "",
    ...SERVICE_LIST.flatMap((s) => [
      "### [" + s.shortTitle + "](" + s.path + ")",
      "",
      s.heroSubtitle,
      "",
      "- **Markdown**: [" + s.path + ".md](" + s.path + ".md)",
      "- **Focus**: " + s.jurisdictionTags.join(" · "),
      "",
    ]),
    "## Contact",
    "",
    "- Email: hello@autonomica.xyz",
    "- GitHub: https://github.com/autonomica-xyz",
    "- Website: https://autonomica.xyz/services",
    "",
  ]
  return lines.join("\n")
}

export function getServiceMarkdown(slug: ServiceSlug): string {
  const s = SERVICE_PAGES[slug]
  const fence = String.fromCharCode(96, 96, 96)
  const lines = [
    "# " + s.shortTitle + " — Autonomica",
    "",
    "> " + s.heroSubtitle,
    "",
    "**Focus:** " + s.jurisdictionTags.join(" · "),
    "**URL:** https://autonomica.xyz" + s.path,
    "",
    "## " + s.contextSection.heading + " " + s.contextSection.accent,
    "",
    s.contextSection.lead,
    "",
    ...s.contextSection.failureModes.map((f) => "- **" + f.title + "** (" + f.label + "): " + f.detail),
    "",
    "## " + s.architectureSection.heading + " " + s.architectureSection.accent,
    "",
    s.architectureSection.intro,
    "",
    ...s.architectureSection.patterns.flatMap((p) => [
      "### " + p.code + ": " + p.title,
      "",
      p.summary,
      "",
      fence + "text",
      ...p.diagram,
      fence,
      "",
      "**Technical Specs:**",
      ...p.specs.map((sp) => "- " + sp),
      "",
      "**Guarantees:**",
      ...p.guarantees.map((g) => "- " + g),
      "",
    ]),
    "## " + s.matrixSection.heading + " " + s.matrixSection.accent,
    "",
    s.matrixSection.intro,
    "",
    "| " + s.matrixSection.columns[0] + " | " + s.matrixSection.columns[1] + " | " + s.matrixSection.columns[2] + " |",
    "| --- | --- | --- |",
    ...s.matrixSection.rows.map((r) => "| " + r.category + " | " + r.scope + " | " + r.controls + " |"),
    ...(s.matrixSection.footnote ? ["", "_" + s.matrixSection.footnote + "_"] : []),
    "",
    "## " + s.engagementSection.heading + " " + s.engagementSection.accent,
    "",
    s.engagementSection.intro,
    "",
    ...s.engagementSection.models.flatMap((m) => [
      "### " + m.code + " — " + m.name + " (" + m.duration + ")",
      "",
      "**Ideal fit:** " + m.fit,
      "",
      ...m.deliverables.map((d) => "- " + d),
      "",
    ]),
    "## Frequently Asked Questions",
    "",
    ...s.faqs.flatMap((f) => ["### " + f.question, "", f.answer, ""]),
    "## Contact",
    "",
    "- Email: [hello@autonomica.xyz](mailto:hello@autonomica.xyz?subject=" + encodeURIComponent(s.ctaSubject) + ")",
    "- All Services: https://autonomica.xyz/services",
    "- GitHub: https://github.com/autonomica-xyz",
    "",
  ]
  return lines.join("\n")
}
