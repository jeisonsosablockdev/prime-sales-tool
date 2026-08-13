# Tauri v2 & Rust Desktop Policy

## Core Guidelines
1. **Lightweight Native Binary**: Keep desktop bundle footprint strictly `<50 MB` and runtime RAM consumption within `30-80 MB`.
2. **Microsecond Local DB Access**: All local UI state and working copies must be queried via `sqlx` against embedded SQLite with read/write latency `<1 ms`.
3. **0 ms UI Responsiveness**: Desktop UI components must perform local updates instantly without blocking on network round-trips.
4. **Security Isolation**: Never embed API keys, secrets, or administrative credentials inside the client desktop binary.
