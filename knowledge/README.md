---
type: Document
title: README
description: README - migrated from knowledge/
tags: [README.md]
timestamp: 2026-08-13T13:45:38Z
resource: https://github.com/jeisonsosablockdev/brids/blob/develop/knowledge/README.md
---

# Knowledge Inbox

This directory is the shared capture-and-promotion layer for reusable workflow knowledge.

Promotion ladder:
1. `knowledge/features/*.md` or RFCs capture delivery-specific evidence.
2. `knowledge/inbox/*` stores reusable observations.
3. `knowledge/proposals/*` stores promotion candidates.
4. `knowledge/guides/*` stores approved reusable guides.
5. `knowledge/governance/*` and CI/scripts store stable mandatory rules and executable enforcement.

Human checkpoints:
- Inbox items can be captured by the agent.
- Promotion to `guide`, `governance`, or `automation` requires human review.
- `AGENTS.md` is updated only after canonical docs or enforcement change.

Commands:
- `npm run knowledge:scan -- --base develop`
- `npm run knowledge:index`
- `npm run knowledge:index -- --check`
- `npm run knowledge:drift`
- `npm run validate:knowledge`

Last Generated: deterministic-from-content

## Snapshot

| Metric | Count |
| --- | ---: |
| Observations | 0 |
| Proposals | 3 |
| Reports | 0 |
| Archived | 58 |
| Observed status | 3 |
| Triaged status | 0 |
| Promoted status | 0 |
| Archived status | 58 |

## Inbox

_No items yet._

## Promotion Proposals

| ID | Status | Target | File | Source |
| --- | --- | --- | --- | --- |
| index | observed | none | [automation](knowledge/proposals/automation/index.md) | n/a |
| index | observed | none | [governance](knowledge/proposals/governance/index.md) | n/a |
| index | observed | none | [guide](knowledge/proposals/guide/index.md) | n/a |

## Reports

_No items yet._

## Archive

| ID | Status | Target | File | Source |
| --- | --- | --- | --- | --- |
| index | archived | none | [API Reference](knowledge/api/index.md) | n/a |
| app-technical-roadmap-investor-brief | archived | none | [App Technical Roadmap and Investor Brief](knowledge/architecture/app-technical-roadmap-investor-brief.md) | n/a |
| architecture-overview | archived | none | [Architecture Overview](knowledge/architecture/architecture-overview.md) | n/a |
| architecture-whitepaper-primal-sales-tool | archived | none | [architecture-whitepaper-primal-sales-tool](knowledge/architecture/architecture-whitepaper-primal-sales-tool.md) | n/a |
| auth-flow | archived | none | [Auth Flow — Hybrid WorkOS + SIWS](knowledge/architecture/auth-flow.md) | n/a |
| authority-model | archived | none | [Authority Model](knowledge/architecture/authority-model.md) | n/a |
| devnet-proof | archived | none | [Devnet Proof](knowledge/architecture/devnet-proof.md) | n/a |
| index | archived | none | [Index](knowledge/architecture/index.md) | n/a |
| linear-context | archived | none | [Linear Context Chat](knowledge/architecture/linear-context.md) | n/a |
| nft-spec | archived | none | [NFT Spec](knowledge/architecture/nft-spec.md) | n/a |
| purchase-tracing | archived | none | [Purchase Tracing Infrastructure](knowledge/architecture/purchase-tracing.md) | n/a |
| rbac | archived | none | [RBAC Model](knowledge/architecture/rbac.md) | n/a |
| rotation-spec | archived | none | [Rotation Spec](knowledge/architecture/rotation-spec.md) | n/a |
| session-model | archived | none | [Session Model](knowledge/architecture/session-model.md) | n/a |
| solana-stack | archived | none | [Solana Stack](knowledge/architecture/solana-stack.md) | n/a |
| stake-audit | archived | none | [Stake Audit](knowledge/architecture/stake-audit.md) | n/a |
| state-machine | archived | none | [State Machine](knowledge/architecture/state-machine.md) | n/a |
| threat-model | archived | none | [Threat Model](knowledge/architecture/threat-model.md) | n/a |
| toolchain-policy | archived | none | [Toolchain Maintenance Policy](knowledge/architecture/toolchain-policy.md) | n/a |
| index | archived | none | [Index](knowledge/database/index.md) | n/a |
| authority-registry | archived | none | [Authority Registry](knowledge/database/models/authority-registry.md) | n/a |
| index | archived | none | [models](knowledge/database/models/index.md) | n/a |
| marketplace-entry | archived | none | [Marketplace Entry](knowledge/database/models/marketplace-entry.md) | n/a |
| mint-job | archived | none | [Mint Job](knowledge/database/models/mint-job.md) | n/a |
| purchase-attempt | archived | none | [Purchase Attempt](knowledge/database/models/purchase-attempt.md) | n/a |
| stake-action | archived | none | [Stake Action Attempt](knowledge/database/models/stake-action.md) | n/a |
| user-profile | archived | none | [User Profile](knowledge/database/models/user-profile.md) | n/a |
| feature-jaymusicmachine-PST-01-prime-repl-harness-implementation | archived | none | [Feature Solution Spec: Agentic REPL Harness con Objeto Dual (PST-01) Implementation](knowledge/features/feature-jaymusicmachine-PST-01-prime-repl-harness-implementation.md) | n/a |
| feature-jaymusicmachine-PST-01-prime-repl-harness | archived | none | [Feature Problem Spec: Agentic REPL Harness con Objeto Dual (PST-01)](knowledge/features/feature-jaymusicmachine-PST-01-prime-repl-harness.md) | n/a |
| clean-code-folder-structure | archived | none | [clean-code-folder-structure](knowledge/governance/clean-code-folder-structure.md) | n/a |
| documentation-policy | archived | none | [Documentation Policy](knowledge/governance/documentation-policy.md) | n/a |
| frontend-ui-policy | archived | none | [Frontend Ui Policy](knowledge/governance/frontend-ui-policy.md) | n/a |
| git-monorepo-policy | archived | none | [Git Monorepo Policy](knowledge/governance/git-monorepo-policy.md) | n/a |
| iconography-rules | archived | none | [Iconography Rules](knowledge/governance/iconography-rules.md) | n/a |
| index | archived | none | [Index](knowledge/governance/index.md) | n/a |
| licenses-report | archived | none | [licenses-report](knowledge/governance/licenses-report.md) | n/a |
| monorepo-symlink-deprecation-guide | archived | none | [monorepo-symlink-deprecation-guide](knowledge/governance/monorepo-symlink-deprecation-guide.md) | n/a |
| nft-policy | archived | none | [Nft Policy](knowledge/governance/nft-policy.md) | n/a |
| pr-policy-source-of-truth | archived | none | [PR Policy Source of Truth](knowledge/governance/pr-policy-source-of-truth.md) | n/a |
| security-quality-policy | archived | none | [Security Quality Policy](knowledge/governance/security-quality-policy.md) | n/a |
| toolchain-policy | archived | none | [Toolchain & Headless Browser Policy](knowledge/governance/toolchain-policy.md) | n/a |
| ai-readable-endpoints-contracts | archived | none | [Ai Readable Endpoints Contracts](knowledge/guides/ai-readable-endpoints-contracts.md) | n/a |
| codex-orchestration-architecture | archived | none | [Codex Orchestration Architecture](knowledge/guides/codex-orchestration-architecture.md) | n/a |
| content-authoring-code-only | archived | none | [Content Authoring Code Only](knowledge/guides/content-authoring-code-only.md) | n/a |
| content-pipeline-and-serializers | archived | none | [Content Pipeline And Serializers](knowledge/guides/content-pipeline-and-serializers.md) | n/a |
| gitflow-pr-structure | archived | none | [Gitflow Pr Structure](knowledge/guides/gitflow-pr-structure.md) | n/a |
| index | archived | none | [Index](knowledge/guides/index.md) | n/a |
| json-ld-contracts | archived | none | [Json Ld Contracts](knowledge/guides/json-ld-contracts.md) | n/a |
| knowledge-promotion-gitflow | archived | none | [Knowledge Promotion Gitflow](knowledge/guides/knowledge-promotion-gitflow.md) | n/a |
| linear-developer-identity-and-documentation-protocol | archived | none | [Linear Developer Identity And Documentation Protocol](knowledge/guides/linear-developer-identity-and-documentation-protocol.md) | n/a |
| linear-mcp-bridge | archived | none | [Linear Mcp BRI-dge](knowledge/guides/linear-mcp-bridge.md) | n/a |
| linear-single-issue-slice-planning | archived | none | [Linear Single Issue Slice Planning](knowledge/guides/linear-single-issue-slice-planning.md) | n/a |
| operability-observability-security-deploy | archived | none | [Operability Observability Security Deploy](knowledge/guides/operability-observability-security-deploy.md) | n/a |
| route-architecture-and-templates | archived | none | [Route Architecture And Templates](knowledge/guides/route-architecture-and-templates.md) | n/a |
| index | archived | none | [BRIDS Knowledge Catalog](knowledge/index.md) | n/a |
| log | archived | none | [Log](knowledge/log.md) | n/a |
| index | archived | none | [Index](knowledge/operations/index.md) | n/a |
| index | archived | none | [Security](knowledge/security/index.md) | n/a |
