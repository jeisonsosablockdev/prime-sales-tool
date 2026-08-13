# Workflow Orchestration Policy

## Core Guidelines
1. **Code-First Workflows**: Build workflow pipelines deterministically in Temporal.io / Windmill.dev.
2. **Idempotency & Retries**: All workflow activities must be idempotent and configure exponential backoff retry policies.
3. **HITL Pause Contracts**: Workflows generating prospect outreach must execute a deterministic pause at **Gate 1** (Batch Lead Approval) and **Gate 2** (Assisted Response Authorization) before calling dispatch endpoints.
