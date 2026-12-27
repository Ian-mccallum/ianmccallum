---
name: Clockwork
slug: clockwork
category: AI & Engineering
role: Architect & Sole Engineer
dateRange: Late 2025 – 2026
summary: A lead-oriented CRM for home-service teams, with AI-assisted intake, follow-up, quote review, and invoice workflows.
seoTitle: 'Clockwork: AI-Assisted CRM for Trades | Ian McCallum'
label: AI operations software
logo: ../../assets/images/projects/clockwork-logo.webp
archived: true
bookACall: false
technologies: [Python, LLM integration, Prompt engineering, Multi-tenant SaaS, Messaging, Payments]
featuredOrder: 9
evidence: Implemented intake, follow-up, quote review, invoice, and outbox mechanisms before Beat the Clock moved to consulting in November 2026.
decisions:
  - Rate-card matches use deterministic prices; unmatched quote drafts can contain unverified estimates.
  - Background work retains explicit retry and failure states instead of hiding them.
  - The send path records outbound work and applies channel and consent controls.
  - Human review and configured automation differ by action, rather than one global AI mode.
  - Tenant access is scoped by company and role.
---

Clockwork is the software I built through Beat the Clock from late 2025 until November 2026, when Beat the Clock moved to consulting. It is a lead-oriented CRM for home-service teams: a request comes in, Tock prepares a brief, follow-ups are scheduled, and quote and invoice work stays visible. A deeper residential service workflow was planned but never finished.

Tock can draft a reply in the owner's voice. Some messages need a person's confirmation; configured acknowledgements and follow-ups can run automatically when channel and consent rules allow them. The important question is what this particular action is allowed to do.

Matching work can use a company's rate card to calculate a price. Unmatched quote drafts may contain model-generated or heuristic estimates, which are not verified company prices. Background retries and the outbox help make failures and outbound actions visible. The engineering work is connecting useful drafts to evidence, permission, and an actual execution result.
