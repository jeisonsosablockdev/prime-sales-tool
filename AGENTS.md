# Agent Routing & Unified Governance

## Canonical Truth
- `knowledge/governance/documentation-policy.md`
- `knowledge/governance/git-monorepo-policy.md`
- `knowledge/governance/frontend-ui-policy.md`
- `knowledge/governance/security-quality-policy.md`
- `knowledge/governance/pr-policy-source-of-truth.json`
- `knowledge/architecture/architecture-whitepaper-primal-sales-tool.md`
- `harness/ci/check-required-docs.sh`
- If this file, `.agents/*`, or repo-local agent skills drift, update the summary to match canonical knowledge docs and scripts. Do not loosen rules here.

## Identity & Stack Alignment
- Primary stack: **Google Antigravity SDK + Gemini Models + Tauri v2 (Rust/SQLite) + Directus Headless CRM (PostgreSQL) + Temporal.io/Windmill + Solana & Metaplex NFTs**.
- Reference policies and workflows under `.agents/policies/` and `.agents/workflows/`.
- **Monorepo Directory Isolation**: Code must sit strictly inside `apps/*`, `packages/*`, or `harness/*`. Zero pollution of the root directory.

## Global Non-Negotiable Rules
1. **Agent Sub-Orchestration**: Always use `invoke_subagent` to delegate complex verifications (`architect`, `tauri`, `directus`, `orchestration`, `ai`, `integrations`, `solana`, `nft`, `qa`, `security`) rather than switching personas internally.
2. **Tool Best Practices**: Always use `replace_file_content`, `grep_search`, `read_file`, and native MCP server tools instead of arbitrary bash scripts. Send long-running tasks to the background.
3. **Planning Mode**: Rely on `implementation_plan.md`, `task.md`, and `walkthrough.md` artifacts to track and report progress.
4. **Human-in-the-Loop (HITL) Gatekeeper Rule**: No automated outbound prospect communication is permitted without explicit human agent authorization passing **Gate 1** (Batch Lead Approval) or **Gate 2** (Assisted Response & Unibox).
5. **Blockchain Interactions**: Devnet only; all Web3 transactions must be real Devnet transactions with real signatures.
6. **Clean Code & Monorepo Structure**: No dead code, no implicit `any`, no hardcoded client API keys. Enforce 4-layer functional monorepo isolation.
7. **Wait for Authorization**: NEVER automatically merge Pull Requests or finish a parent branch without explicit user authorization (Human Acceptance).

## Entry Rules
- Start with `planner`.
- When the brief is vague or underspecified, run `pnpm task:init` before branching; it is the canonical bootstrap entrypoint.
- Derive the branch family from Linear issue type: `feature/*`, `bugfix/*`, `fix/*`, `hotfix/*`, `epic/*`, `security/*`, `nft/*`, `refactor/*`.
- For new features, require:
  - `knowledge/features/feature-<slug>.md`
  - `knowledge/features/feature-<slug>-implementation.md`
- For new fixes, require:
  - `knowledge/fixes/fix-<slug>.md`
  - `knowledge/fixes/fix-<slug>-implementation.md`
- Load only the matching `.agents/workflows/*.md` and `.agents/policies/*.md`.

## Workflow Routing
- Feature Slicing & FDD Scaffolding (`feature/*`, 4-Layer Architecture): `.agents/workflows/fdd-scaffold-cycle.md` (Obligatorio como 1er paso por `architect`)
- Desktop client (`apps/desktop`, Tauri v2, Rust, local SQLite): `.agents/workflows/tauri-client-cycle.md`
- CRM & Backend (`apps/directus`, PostgreSQL, RBAC, WebSockets): `.agents/agents/directus.yaml`
- Workflow Pipelines (`apps/orchestrator`, Temporal.io, Windmill): `.agents/workflows/orchestration-cycle.md`
- AI & Lead Enrichment (Gemini 1.5 Flash, Apollo, Clay, Apify): `.agents/workflows/ai-enrichment-cycle.md`
- Solana/NFT on-chain runtime (`@solana/kit`, Metaplex): `.agents/workflows/blockchain-cycle.md` or `.agents/workflows/nft-cycle.md`
- Shared contracts & domain packages (`packages/domain`): `.agents/agents/architect.yaml`

## Agent Specialists (`.agents/agents/*.yaml`)
- `planner`: detect scope, require Linear/artifact preconditions, activate workflows, delegate, aggregate evidence, enforce Definition of Done.
- `architect`: Monorepo root directory structure guardian and strict 4-Layered Functional Architect across Web3 & Sales Automation.
- `tauri`: Tauri v2 + Rust desktop client, `sqlx` embedded SQLite, 0 ms UI, HITL desktop interface.
- `directus`: Directus Headless CRM, PostgreSQL schema, RBAC, audit logs, WebSockets/REST sync.
- `orchestration`: Temporal.io / Windmill async workflows, exponential backoffs, HITL pauses.
- `ai`: Gemini API prompt synthesis, intent signal extraction, personalized draft generation.
- `integrations`: Apollo API, Clay API, Apify, Smartlead API, Unipile API (LinkedIn/WhatsApp/IG), Deepgram API.
- `solana`: Solana/Anchor/Devnet execution, RPC & account-state proof.
- `nft`: Mint authority, metadata, collection, royalties, Metaplex-specific invariants.
- `frontend`: Next.js / React UI components, SSR boundaries, client state.
- `api`: REST/GraphQL/tRPC endpoints, Zod validation, webhooks.
- `db`: Database schemas, migrations, query performance, and persistence repositories.
- `state`: Client and global state management (Zustand, React Query).
- `qa`: Tests, Playwright, Synpress, evidence index, responsive verification.
- `docs`: Canonical knowledge sync, feature/fix artifacts, RFC traceability.
- `security`: Authority, replay, signer, API key isolation, and trust-boundary review.
- `reviewer`: Explicit clean-code audit, duplication, naming, dead-code, governance, and final completion gate.

## Definition of Done
- `pnpm validate`
- Explicit `clean-code` pass completed and any blocking findings are resolved
- Zero hardcoded API keys in desktop client binaries (`apps/desktop`)
- Required docs updated per `knowledge/governance/documentation-policy.md`
- Final `develop` merge has explicit user manual-test approval recorded as `Human Acceptance`
