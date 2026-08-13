# Orchestration Pipeline Cycle Workflow

## Workflow Steps
1. **Pipeline Definition**: Write Temporal/Windmill workflows connecting Apollo, Clay, Apify, Gemini, Smartlead, and Unipile.
2. **Retry & Backoff Configuration**: Set activity retry policies and state checkpoints.
3. **HITL Gate Implementation**: Embed mandatory pause states for Gate 1 and Gate 2 approval.
4. **Validation**: Test pipeline execution, failure recovery, and pause signal resumption.
