# Tauri Desktop Client Cycle Workflow

## Workflow Steps
1. **IPC & Local Schema Design**: Define Tauri IPC commands and local SQLite schema (`sqlx`).
2. **0 ms UI Implementation**: Implement desktop UI components using local-first SQLite cache.
3. **HITL Integration**: Wire keyboard shortcuts and batch approval triggers (Gate 1 & Gate 2).
4. **Validation**: Verify binary footprint (<50 MB) and local read latency (<1 ms).
