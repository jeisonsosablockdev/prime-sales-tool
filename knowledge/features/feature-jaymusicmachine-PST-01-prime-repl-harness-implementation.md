---
type: Feature Spec
title: Feature Solution Spec: Agentic REPL Harness con Objeto Dual (PST-01) Implementation
description: Especificación de la solución técnica por capas y DoD para la integración del Agentic REPL Harness (PST-01).
tags: [features, harness, repl, okf, implementation, pst-01]
timestamp: 2026-08-13T07:20:00Z
resource: https://github.com/jaymusicmachine/primal-sales-tool/blob/develop/knowledge/features/feature-jaymusicmachine-PST-01-prime-repl-harness-implementation.md
---

# Feature Solution Spec: Agentic REPL Harness con Objeto Dual (PST-01) Implementation

## 1. Governance & Agent Assignment
- **Initiative Planner**: `planner`
- **Lead Implementation Specialist**: `architect` & `tauri`
- **Subagent Support**: `directus`, `solana`, `qa`, `security`
- **Documentation Guardian**: `docs`
- **Human-in-the-Loop Gatekeeper**: `architect` (Gate 1 & Gate 2)

## 2. Solution Overview & 4-Layer Architecture

El **Feature REPL Harness** se ubica estrictamente dentro del directorio `harness/repl/` para cumplir con la política de **cero contaminación de la raíz**.

```text
+-----------------------------------------------------------------------------------------+
| Application / REPL CLI Layer                                                            |
| - harness/repl/index.ts (pnpm repl / pnpm feature:repl entrypoint)                       |
| - harness/repl/antigravity-bindings.ts (API wrapper for Antigravity subagents)         |
+-----------------------------------------------------------------------------------------+
| Domain & Execution Layer                                                                |
| - harness/repl/modules/spec-inspector.ts (Inspects knowledge/features/ feature specs)   |
| - harness/repl/modules/domain-eval.ts (Evaluates packages/domain functions in-memory)  |
| - harness/repl/modules/governance-check.ts (Runs 4-layer isolation & doc drift checks)  |
+-----------------------------------------------------------------------------------------+
| Infrastructure & Context Layer                                                          |
| - harness/repl/repl-context.ts (Auto-loads current Git branch, Linear PST-01 context)  |
| - harness/repl/modules/db-sandbox.ts (Directus REST/GraphQL & SQLite sqlx sandbox)     |
| - harness/repl/modules/solana-sim.ts (@solana/kit Devnet tx simulation runner)          |
| - harness/repl/state/ (In-memory variable store for heavy logs & AST dumps)             |
+-----------------------------------------------------------------------------------------+
```

## 3. Especificación del Objeto Dual

### Objeto 1: Developer DX / Human Harness
1. **Comando Principal**: `pnpm repl` o `pnpm feature:repl`.
2. **Context Auto-Resolution**: Al iniciar, resuelve la rama Git actual, extrae el ID de Linear (`PST-01`) y lee `knowledge/features/feature-jaymusicmachine-PST-01-prime-repl-harness.md`.
3. **Instantaniedad**: Permite probar funciones en `packages/domain`, schemas en Directus, consultas en SQLite local y transacciones en Solana Devnet en segundos.

### Objeto 2: Agent Sub-Sandbox / Antigravity Agentic Harness
1. **Sub-agents as Functions**: Los subagentes (`planner`, `tauri`, `directus`, `solana`, `qa`) se pueden invocar como métodos asíncronos programables (`await subagents.tauri.run(...)`).
2. **Context as Variables**: Los artefactos pesados (logs de compilación, trazas, volcados DB) se guardan en `harness/repl/state/`. El agente de Antigravity consulta únicamente métricas y selecciones filtradas sin saturar el prompt del LLM.
3. **Continual Harness**: Capacidad para que el agente actualice habilidades en `.agents/skills/` basadas en patrones de error descubiertos en el REPL.
4. **HITL Enforcing**: Pausa obligatoria antes de cualquier acción con efectos secundarios reales (Smartlead, Unipile, Solana Mainnet).

## 4. Atomic Slices & Logical Sequence

- **SLICE-1 (Infraestructura REPL & Context Auto-Loader)**: Implementación de `harness/repl/index.ts` y `harness/repl/repl-context.ts` con lectura de variables `.env.development` y resolución de rama Git/Linear.
- **SLICE-2 (Módulos de Inspección de Dominio & Gobernanza)**: Implementación de `spec-inspector.ts`, `domain-eval.ts` y `governance-check.ts` para pruebas al vuelo del código y de las políticas.
- **SLICE-3 (Sandbox de Datos & Simulación Web3)**: Integración de `db-sandbox.ts` (Directus/SQLite) y `solana-sim.ts` (`@solana/kit` Devnet).
- **SLICE-4 (Antigravity Subagent Bindings & Continual Harness)**: Implementación de `antigravity-bindings.ts` para mapear los subagentes `.agents/agents/*.yaml` como funciones programables e integración de auto-actualización de skills.

## 5. Local Definition of Done (DoD)
- [ ] Documentos de feature generados en `knowledge/features/` para `PST-01`.
- [ ] Cero contaminación del directorio raíz del monorepo (`harness/repl/` exclusivamente).
- [ ] `pnpm validate` ejecuta con 0 errores y 0 advertencias.
- [ ] Interacciones Web3 aisladas estrictamente en Devnet/Surfpool.
- [ ] Garantía de que ninguna acción saliente evade las puertas **Gate 1** y **Gate 2**.
- [ ] Aprobación manual explícita registrada (`Human Acceptance`).

## 6. Spec Artifact Traceability
- **Problem Spec**: [feature-jaymusicmachine-PST-01-prime-repl-harness.md](file:///Users/jaymusicmachine/Documents/Desarrollo/primal-sales-tool/knowledge/features/feature-jaymusicmachine-PST-01-prime-repl-harness.md)
- **Solution Spec**: [feature-jaymusicmachine-PST-01-prime-repl-harness-implementation.md](file:///Users/jaymusicmachine/Documents/Desarrollo/primal-sales-tool/knowledge/features/feature-jaymusicmachine-PST-01-prime-repl-harness-implementation.md)
- **Linear Issue**: `PST-01`
