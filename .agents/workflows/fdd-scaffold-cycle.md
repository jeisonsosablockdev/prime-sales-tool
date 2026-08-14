# FDD Scaffold Cycle (Gemini/Antigravity Workflow)

## Trigger
- Inicio de cualquier rama `feature/*` o nueva vertical slice en el monorepo.
- Creación de nuevos módulos de dominio o interfaces en `apps/desktop`, `apps/directus`, `apps/orchestrator` o `packages/domain`.

## Subagents & Roles
- `architect` (**GUARDIAN PRIMARIO**: Garantiza la ejecución de FDD Scaffolding ANTES del código de entrega)
- `planner` (Orquestador de la iniciativa OKF)
- `qa` (Verificador de las reglas de 4 capas en Vitest/harness)

## Regla de Ubicación para Componentes Compartidos (`shared/`)
- **Vertical Feature Slices**: Viven en `src/features/<feature-name>/` (ej: `landing/`, `marketplace/`, `unibox/`).
- **Componentes Transversales Compartidos (`shared/`)**:
  - `src/features/shared/auth/`: Sign-In híbrido (SIWS + WorkOS OAuth), reconciliador y RBAC global.
  - `src/features/shared/ui/`: UI Kit global (Botones, Modales, Tema oscuro/claro, Motion 12).
  - `src/features/shared/wallet/`: Conexión de wallet cripto y estado de red Solana.
  - `packages/domain`: Contratos Zod y tipos de dominio puro compartidos entre apps.

## Required Policies
- `.agents/policies/architecture-policy.md`
- `.agents/policies/clean-code-folder-structure.md`
- `.agents/policies/docs-policy.md`

## Antigravity Execution Sequence
| Paso | Meta | Acción del Agente / Gemini |
| --- | --- | --- |
| **1** | **Verificar Alcance FDD** | El subagente `architect` valida el nombre de la feature y la app de destino (`desktop`, `directus`, `orchestrator`, `domain`). |
| **2** | **Ejecutar FDD Scaffolding (PRIMER PASO OBLIGATORIO)** | Invocación del generador FDD en el REPL: `fdd.scaffoldFeature({ featureName: "<slug>", targetApp: "<app>" })` o ejecutor `harness/repl/modules/fdd-scaffolder.ts`. |
| **3** | **Verificar Estructura de 4 Capas** | Confirmar la existencia de las carpetas:<br>• `presentation/`<br>• `application/`<br>• `domain/`<br>• `infrastructure/`<br>• `index.ts` (muro de exportación pública). |
| **4** | **Validación de Gobernanza** | Ejecutar `governance.check4LayerArchitecture()` o `./harness/ci/check-layered-architecture.sh`. |
| **5** | **Autorización para Código de Entrega** | Solo tras confirmar la estructura FDD vacía y limpia, el `architect` aprueba el inicio de la implementación. |

## Evidencia Requerida en Walkthrough
- Confirmación del scaffolding FDD generado en `apps/<target>/src/features/<slug>/`.
- Resultado limpio del script `check-layered-architecture.sh`.
- Exportaciones públicas verificadas en `index.ts`.
