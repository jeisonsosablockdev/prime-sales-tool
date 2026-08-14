---
type: Feature Spec
title: Feature Problem Spec: Agentic REPL Harness con Objeto Dual (PST-01)
description: Especificación del problema y objeto dual (Developer DX y Agent Sub-Sandbox) para la integración del REPL en el harness.
tags: [features, harness, repl, okf, pst-01]
timestamp: 2026-08-13T07:20:00Z
resource: https://github.com/jaymusicmachine/primal-sales-tool/blob/develop/knowledge/features/feature-jaymusicmachine-PST-01-prime-repl-harness.md
---

# Feature Problem Spec: Agentic REPL Harness con Objeto Dual (PST-01)

## What problem exists
Actualmente, los ingenieros humanos y los subagentes de IA (`planner`, `tauri`, `directus`, `solana`, `qa`, `security`) prueban cambios en la arquitectura Local-First (Tauri v2 + Rust, SQLite local, Directus PostgreSQL, Temporal.io y Solana Devnet) mediante builds completos o ejecuciones estáticas de la suite de pruebas.

Esto genera dos problemas principales:
1. **Desarrolladores Humanos**: Alta latencia en el bucle de feedback al probar lógicas de `packages/domain`, consultas Directus/SQLite o instrucciones Anchor de Solana, requiriendo levantar múltiples servicios para validar pequeñas hipótesis.
2. **Agentes de IA (Google Antigravity SDK)**: Los agentes adivinan modificaciones de código en archivos `.ts`/`.rs` a ciegas, acumulando logs gigantescos en la ventana de contexto de tokens (lo que degrada el razonamiento del LLM) y requiriendo múltiples turnos de chat para coordinar subagentes.

## Why it matters
El desarrollo de características comerciales y blockchain en **Primal Sales Tool** requiere alta precisión y cero regresiones en gobernanza. Sin una mesa de ensayo interactiva:
- La velocidad de iteración de los desarrolladores humanos se reduce considerablemente.
- Los agentes de IA consumen un alto volumen de tokens enviando arreglos a ciegas sin probarlos previamente en un entorno seguro antes de escribir en disco.
- Se arriesga romper la arquitectura de 4 capas o violar las políticas de gobernanza de `AGENTS.md`.

## What outcome is expected (El Objeto Dual)
La creación de un **Agentic REPL Harness** en `harness/repl/` accesible vía `pnpm repl` o `pnpm feature:repl` que satisface un **Objeto Dual**:

1. **Objetivo 1 (Developer DX / Human Harness)**:
   - Consola CLI interactiva en tiempo real para ingenieros humanos.
   - Precarga automática del contexto de la rama Git actual, el issue de Linear (`PST-01`) y la especificación de la feature en `knowledge/features/`.
   - Evaluación instantánea de funciones en `packages/domain`, consultas a Directus PostgreSQL y SQLite local (`sqlx`), y simulación de transacciones en Solana Devnet.

2. **Objetivo 2 (Agent Sub-Sandbox / Antigravity Agentic Harness)**:
   - **Sub-agents as Functions**: Los subagentes declarados en `.agents/agents/*.yaml` se pueden invocar como funciones programáticas en scripts de orquestación.
   - **Context as Variables**: Los artefactos pesados (logs de build, schemas DB, ASTs) se almacenan en variables de memoria del REPL, permitiendo al agente de Antigravity consultar solo métricas filtradas sin agotar su ventana de tokens.
   - **Continual Harness**: Capacidad para que el agente actualice dinámicamente habilidades y reglas en `.agents/skills/` basadas en la experiencia acumulada en el REPL.
   - **Enforcing de Gobernanza & HITL**: Respeto estricto e inviolable a las puertas **Gate 1** (Batch Lead Approval) y **Gate 2** (Assisted Response & Unibox) antes de cualquier acción saliente.

## What gaps exist today
1. No existe una consola interactiva REPL en `harness/`.
2. Los subagentes de Antigravity se invocan de forma aislada en turnos de conversación independientes sin memoria compartida programable.
3. No hay un mecanismo para filtrar logs pesados antes de introducirlos al contexto del LLM.

## What questions remain open
- Se requiere definir las firmas de exportación de `harness/repl/antigravity-bindings.ts` para conectar con el SDK nativo de Google Antigravity.
