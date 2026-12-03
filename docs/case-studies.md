# Case studies

Short write-ups of work I can talk through in detail. Numbers are the ones I can stand behind; where a result belongs to a wider program, I say so.

---

## 1. Supplier asset recovery (AT&T)

**Problem.** Network equipment, such as fiber optic gear, came back from suppliers in bulk FedEx returns with no tracking. It sat at regional sites and was never recovered.

**What I built.** AI agents that match pallet numbers on the returns, find where the equipment is stuck, and start the recovery workflow.

**Result.** Part of an org-wide asset recovery program.

---

## 2. Agent Hub and the central AI Foundry (AT&T)

**Problem.** Business leaders had no single view of the AI agents being built, and every application team was setting up its own model access.

**What I built.**
- **Agent Hub** on Azure App Service: one view of the overall agentic investment, with every agent, its owner and what it is doing.
- **Central Azure AI Foundry onboarding:** application teams connect to one shared Foundry orchestrator and Azure OpenAI instead of running their own.

**How I approach a new agent.** Architecture first: how it signs in, what data it can reach, how it fails and what it costs. Then prompt versioning, grounding checks, evaluation runs and fallback models before it goes live, and monitoring, alerting and token budgets after.

**Result.** Contract cost analysis and other manual work automated; across the program, work equal to 15–20 full-time people.

---

## 3. Event-driven SRE agents (AT&T)

**Problem.** Observability alerts needed a person to pick them up, look around and decide what to do.

**What I built.** SRE agents driven by events. Application Insights alerts land on Azure Service Bus, and Functions, Container Apps and Logic Apps run the checks and logic for each one. We are now moving that orchestration into Azure AI Foundry.

---

## 4. Kubernetes at scale (P&G via LTIMindtree)

**Starting point (2020).** Two public clusters in the China region.

**What I did.**
- Hosted workloads for different P&G businesses on these clusters: GPU training and inference, CPU-heavy data jobs and customer-facing apps, each on its own stack.
- Ran GitOps with Flux and ArgoCD so every cluster and app change went through Git, and kept Istio, Cilium and Prometheus compatible across upgrades.
- Built event-driven integrations with Event Hubs and Service Bus that feed cluster events and metrics into Application Insights, Prometheus and Grafana.
- Onboarded about 50 clusters by hand, then moved cluster builds to Terraform and Launchpad, a self-service portal used by 200+ engineering teams that saves 5,000+ engineering hours a year.
- Upgraded clusters by hand from v1.14 to v1.25, then automated upgrades with PowerShell runbooks in Azure Automation, wired to Service Bus and Application Insights. Each run upgrades the control plane, adds nodes on the new version, drains the old ones and deletes them. Every upgrade and failed node shows on a dashboard. Later rounds reached v1.32 with no customer-facing incidents.
- Moved to private clusters with Private Link and private endpoints to PaaS services, ran Wiz with Kyverno and OPA Gatekeeper admission policies, and set up Velero backups before AKS offered backup built in.
- Was on call for production, handled P1 incidents and API latency problems (including load balancer testing), and wrote postmortems.
- Supported GPU and HPC clusters, including NVIDIA H100/B200 and AMD MI325X: drivers, kernels, RDMA and stress tests, Slurm scheduling.
- Helped cut about $100K a month by right-sizing GPU and CPU node pools and shutting down idle App Services and Function Apps.

**End state.** 150+ clusters across AKS, EKS and GKE.

---

## 5. HKAIVERSE platform (freelance architect)

**Idea.** A company where all the engineering is AI automation: AI agents work alongside the team on enrollment, support, invoicing, recruiting and marketing.

**Architecture.**
- 50+ agents, each with limits on what it can do alone, points where a person has to approve, and an audit trail.
- Agents reach data only through an MCP gateway with an approved tool list.
- Release gates run evaluation suites against each model and prompt version.
- The multi-tenant ASF engine reads evidence, writes grounded gap readings and plans next steps, with OIDC tenant isolation and per-tenant spend caps.
- Model routing keeps learner data on India-region Azure OpenAI deployments (GPT-4o, GPT-4.1-mini).
- Production has no public endpoint: internal Container Apps in a Central India VNet behind a Cloudflare tunnel, private endpoints to Cosmos DB, Key Vault and Azure OpenAI, and learner AI calls kept in India.
- Business systems: a read-only Dynamics 365 connector that never pulls personal fields, secure banking and payment integrations, and voice interview agents.

**Result.** Voice interview agents screened about 300 students from two colleges in 3 to 4 hours.

---

## 6. Adaptive Systems Framework (personal proof of concept)

A loop: goal → evidence → grounded gap reading → recommended next step → result and feedback. Recommendations stay advisory, and people make hiring and capability decisions. This is a proof of concept, not a production product.
