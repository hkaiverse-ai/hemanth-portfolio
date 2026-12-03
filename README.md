<div align="center">

# Hemanth Kumar Dannaboyina

**Site Reliability · Cloud Platforms · AI Automation**

I build AI automation for businesses, and I start with the architecture.

[Portfolio](https://hkaiverse-ai.github.io/hemanth-portfolio/) · [LinkedIn](https://www.linkedin.com/in/hemanth-kumar-yadav-79078b1b2/) · [Email](mailto:hemanthkyadav07@gmail.com) · [Resume (PDF)](resumes/Hemanth_Kumar_Dannaboyina_Resume.pdf)

Florida, USA · Open to relocation

</div>

---

## About me

I have spent 8+ years keeping production systems running on Azure, AWS and GCP. For almost five years I was on P&G's Kubernetes platform team while it grew from 2 clusters to more than 150. Today at AT&T I look after the Azure platform our AI agents run on, and I work with business teams to replace slow manual work with agents.

The way I work is simple: understand the business problem, design the architecture (identity, data access, failure handling, cost), then build, ship and run it.

## At a glance

| | |
|---|---|
| **8+ years** | Cloud and infrastructure engineering |
| **150+ clusters** | AKS, EKS and GKE at P&G |
| **200+ teams** | Using Launchpad, the self-service platform I built at P&G |
| **15–20 FTEs** | Manual work taken over by AI agents across the AT&T program |

## Selected work

### AT&T · GenAI SRE Infrastructure Engineer · 2025–present
- **Supplier asset recovery.** Network equipment such as fiber optic gear came back from suppliers in bulk FedEx returns with no tracking and sat at regional sites. I built agents that match pallet numbers to find it and start recovery.
- **Agent Hub.** An App Service app that gives business leaders one view of their overall agentic investment: every agent we run, who owns it and what it is doing.
- **Event-driven SRE agents.** Application Insights alerts flow over Service Bus to Functions, Container Apps and Logic Apps; that orchestration is now moving into Azure AI Foundry.
- **Central Azure AI Foundry.** I onboard application teams to one shared Foundry orchestrator and Azure OpenAI instead of each team running its own.
- **Secure releases.** Images are scanned at build and promoted unchanged to production, pipelines use OIDC instead of stored secrets, and agent services fail over to a second region.

### Procter & Gamble (via LTIMindtree) · SRE / Kubernetes Platform Engineer · 2020–2025
- Started with 2 public clusters in the China region, onboarded about 50 by hand, then moved cluster builds to Terraform and Launchpad.
- Upgraded clusters by hand from v1.14 to v1.25, then automated it with PowerShell runbooks in Azure Automation (control plane first, new nodes, drain and delete the old ones, every failed node on a dashboard). Later rounds reached v1.32 with no customer-facing incidents.
- Moved to private clusters with Private Link, ran Wiz with Kyverno and OPA Gatekeeper, and set up Velero backups before AKS had backup built in.
- On call for production, P1 incidents and postmortems; GPU and HPC clusters including NVIDIA H100/B200 and AMD MI325X.

### HKAIVERSE · Freelance AI Solutions Architect · 2026–present
- Architected an AI automation platform on Azure where agents work alongside the team on enrollment, support, invoicing, recruiting and marketing: FastAPI services on Container Apps, Azure OpenAI and Azure AI Foundry models, Cosmos DB, Entra ID.
- 50+ agents, each with limits on what it can do alone, points where a person has to approve, and an audit trail. Agents reach data only through an MCP gateway.
- The multi-tenant ASF engine reads evidence, writes grounded gap readings and plans next steps, with OIDC tenant isolation and per-tenant spend caps.
- Model routing keeps learner data on India-region Azure OpenAI; evaluation suites gate every model and prompt change.
- Production has no public endpoint: internal Container Apps in a VNet, private endpoints to data services, and gated releases.
- Voice interview agents screened about 300 students from two colleges in 3 to 4 hours.

### Adaptive Systems Framework (personal proof of concept)
A loop that connects a goal, evidence, a grounded gap reading, a recommended next step and the result. Recommendations stay advisory; people make the decisions.

More detail: [case studies](docs/case-studies.md).

## How I design AI platforms

```mermaid
flowchart LR
  A[Business problem] --> B[Architecture first<br/>identity · data access · failure · cost]
  B --> C[Build the agent<br/>prompts · grounding · evals]
  C --> D[Ship it<br/>scanned image · gated release]
  D --> E[Run it<br/>monitoring · alerts · budgets]
  E --> A
```

```mermaid
flowchart TB
  subgraph Apps[Application teams]
    A1[App 1]
    A2[App 2]
    A3[App 3]
  end
  Apps --> G[MCP gateway / API layer]
  G --> F[Central Azure AI Foundry]
  F --> O[Azure OpenAI]
  F --> M[Monitoring and cost controls]
```

*Diagrams are simplified illustrations, not copies of any employer's systems.*

## Skills

**Cloud and platform:** Azure (AKS, Container Apps, App Service, Functions, Cosmos DB, Key Vault, Private Link), AWS (EKS), GCP (GKE), Terraform, Bicep, GitHub Actions, ArgoCD, FluxCD
**AI:** Azure OpenAI (GPT-4o, GPT-4.1-mini), Azure AI Foundry, MCP, LangGraph, RAG, Azure AI Search, LLM evaluation, model routing, voice agents
**Reliability and security:** SLOs, on-call, incident response, postmortems, failover, Prometheus, Grafana, OpenTelemetry, Kyverno, OPA Gatekeeper, Wiz
**Languages:** Python, TypeScript, Bash, PowerShell

**Certifications:** CKA · AZ-305 · AI-102 · DP-100 · Six Sigma Green Belt
**Education:** M.S. Industrial Engineering, University of South Florida · B.Tech. Mechanical Engineering, JNTUH

## Resumes

| Version | PDF | Word |
|---|---|---|
| SRE / Cloud / AI Platform (main) | [PDF](resumes/Hemanth_Kumar_Dannaboyina_Resume.pdf) | [DOCX](resumes/Hemanth_Kumar_Dannaboyina_Resume.docx) |
| Forward Deployed / GenAI | [PDF](resumes/Hemanth_Kumar_Dannaboyina_Forward_Deployed.pdf) | [DOCX](resumes/Hemanth_Kumar_Dannaboyina_Forward_Deployed.docx) |

---

<sub>This repository holds my public career material only. It contains no employer or client source code, internal screenshots, credentials or customer data.</sub>
