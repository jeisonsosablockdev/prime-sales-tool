---
type: ADR
title: Architecture Whitepaper Primal Sales Tool
description: Architecture Whitepaper Primal Sales Tool - migrated from knowledge/
tags: [architecture]
timestamp: 2026-08-13T13:45:38Z
resource: https://github.com/jeisonsosablockdev/brids/blob/develop/knowledge/architecture/architecture-whitepaper-primal-sales-tool.md
---

# Executive Brief & Technical Whitepaper

**Proyecto**: Primal Sales Tool  
**Fecha**: Agosto 2026  
**Documento**: Whitepaper de Arquitectura Técnica y Modelo Operativo (Investor Brief)

---

## 1. Tesis de Inversión y Propuesta de Valor

El modelo tradicional de ventas B2B (Sales Development Representatives o SDRs) enfrenta una crisis de eficiencia: altos costos operativos, rotación constante de personal, baja entregabilidad en canales saturados y fricción en tareas administrativas.

Primal Sales Tool resuelve esto mediante un paradigma de **Amplificación Operativa**: una arquitectura **Local-First** potenciada por Inteligencia Artificial y orquestación asíncrona que permite a un equipo reducido de 2 o 3 agentes generar el volumen, la precisión y los resultados de un departamento de ventas de 20 personas.

```
[ Enfoque Tradicional ]   10 SDRs  --->  Manual Research & Cold Emailing  --->  Bajo ROI
[ Primal Sales Tool ]     2 SDRs   --->  Engine AI + Orquestación Omnicanal --->  Alto ROI & Cierre
```

### Métricas Clave de Eficiencia
- **Capacidad de Salida**: Multiplicación de x5 a x10 en el volumen de cuentas prospectadas e investigadas por agente.
- **Reducción de Latencia Operativa**: Tiempo de respuesta a leads entrantes o interacciones omnicanal menor a 1 minuto gracias a la arquitectura Local-First (0 ms en interfaz local).
- **Eficiencia de Capital**: Reducción del 70% en la nómina comercial mediante la automatización del 80% de la carga de trabajo repetitiva (investigación, clasificación, redacción de borradores y sincronización de datos).

---

## 2. Visión General de la Arquitectura del Sistema

La plataforma está diseñada bajo una **Arquitectura Orientada a Eventos y Señales (Event-Driven Architecture)**, desacoplando los motores de ejecución intensiva (scraping, enriquecimiento e inferencia de IA) de la interfaz de trabajo de los agentes.

```
                               +------------------------------------------+
                               |     CAPA DE DATOS Y ADMINISTRACIÓN       |
                               |    Directus Headless CRM (PostgreSQL)    |
                               +------------------------------------------+
                                     ▲                            ▲
                        WebSockets / |                            | API / REST
                         REST Sync   ▼                            ▼
+------------------------------------------+        +------------------------------------------+
|       CLIENTE LOCAL (SDR DESK)           |        |      MOTOR DE ORQUESTACIÓN ASÍNCRONA     |
|   Primal Sales Tool (Tauri v2 + Rust)    |        |   Temporal.io / Windmill (Microservicio) |
|   • SQLite Local Embedded (0 ms UI)      |        |   • Manejo de Estados y Reintentos       |
|   • Interfaz Human-in-the-Loop (HITL)    |        |   • Pausas para Aprobación Humana        |
+------------------------------------------+        +------------------------------------------+
                                                                  │
                                           ┌──────────────────────┴──────────────────────┐
                                           ▼                                             ▼
                        +------------------------------------+        +------------------------------------+
                        |  MÓDULO DE IA & ENRIQUECIMIENTO    |        |   INTEGRACIONES OMNICANAL          |
                        |  • Apollo API (Extracción)         |        |   • Smartlead API (Email Outreach) |
                        |  • Clay API (Enriquecimiento)      |        |   • Unipile API (LinkedIn/WA/IG)   |
                        |  • Apify (Web Scraping)            |        |   • Deepgram API (Voice Analytics) |
                        |  • Gemini API (LLM Personalization)|        +------------------------------------+
                        +------------------------------------+
```

---

## 3. Especificación del Tech Stack

| Capa de Software | Tecnología Seleccionada | Justificación Técnica y Función en la Plataforma |
| :--- | :--- | :--- |
| **App de Escritorio (Client)** | Tauri v2 + Rust | Reemplaza infraestructuras pesadas tipo Electron. Genera un binario nativo ligero (<50 MB footprint) con consumo de memoria mínimo (~30–80 MB RAM). |
| **Base de Datos Local** | SQLite (`sqlx` en Rust) | Arquitectura Local-First. Almacena la copia de trabajo asignada al agente. Permite lecturas/escrituras locales en microsegundos (<1 ms), garantizando una interfaz fluida sin latencia de red. |
| **CRM & Data Core** | Directus Headless CRM | Fuente central de verdad sobre PostgreSQL. Gestiona la autenticación, roles, control de acceso basado en atributos (RBAC), registro de auditoría de señales y APIs REST/GraphQL/WebSockets automáticas. |
| **Orquestación de Workflows** | Temporal.io / Windmill.dev | Motor de orquestación asíncrona Code-First. Controla la ejecución de pipelines de datos, reintentos con exponential backoff, manejo de fallos y pausas de flujo para la intervención humana (HITL). |
| **Extracción & Prospección** | Apollo API + Apify | Provee datos B2B estructurados (firmográficos, tecnográficos y datos de contacto). Apify ejecuta scrapers para fuentes web vivas no estructuradas. |
| **Enriquecimiento de Datos** | Clay API | Ejecuta cascadas de enriquecimiento (Waterfall Enrichment) combinando múltiples proveedores de datos para sintetizar señales de intención (contrataciones, fondeo, stacks tecnológicos). |
| **Inferencia de IA & LLM** | Gemini API | Inferencia de alta velocidad y bajo costo por token (Gemini 1.5 Flash). Analiza el contexto de las cuentas objetivo, extrae puntos de dolor y genera propuestas y borradores hiperpersonalizados. |
| **Outreach Omnicanal** | Smartlead API + Unipile API | Smartlead: Gestiona secuencias masivas de correo con rotación de dominios y calentamiento (warm-up). Unipile: API unificada para interactuar en LinkedIn, WhatsApp e Instagram sin salir de la app. |
| **Blockchain & Web3** | Solana Devnet + Metaplex | Firma de transacciones on-chain reales, minting de colecciones NFT, trazabilidad de credenciales e incentivos descentralizados. |

---

## 4. Arquitectura Human-in-the-Loop (HITL)

El sistema no opera como un bot autónomo desatendido, lo cual destruiría la entregabilidad y la reputación de la marca. Funciona bajo una estructura de **Control e Intervención Humana (Human-in-the-Control-Loop)**, donde la IA ejecuta el análisis pesado de datos y el agente humano mantiene la dirección estratégica y la supervisión.

```
[ EXTRACCIÓN Y ENRIQUECIMIENTO ]
Apollo / Clay / Apify
       │
       ▼
[ ANÁLISIS E INFERENCIA CON IA ]
Gemini sintetiza contexto y redacta propuestas
       │
       ▼
========================================================================
  GATE 1: REVISIÓN DE LEADS & BATCH APPROVAL (Primal Sales Tool UI)
  El agente evalúa los datos y aprueba con atajos de teclado (0 ms).
========================================================================
       │ (Aprobado)
       ▼
[ EJECUCIÓN DE SECUENCIAS OMNICANAL ]
Smartlead (Email) / Unipile (LinkedIn / WhatsApp)
       │
       ├─► Evento: El Prospecto Responde
       │
========================================================================
  GATE 2: RESPUESTA ASISTIDA & UNIBOX (Primal Sales Tool UI)
  La IA sugiere 3 borradores estratégicos en la Unibox.
  El agente selecciona, edita y autoriza el envío en 1 clic.
========================================================================
```

---

## 5. Casos de Uso Prácticos y Flujos Operativos

### Ejemplo 1: Venta B2B de Seguros Corporativos (Póliza Colectiva / GMM)
- **Objetivo**: Prospectar Directores de Recursos Humanos (CHROs) y Gerentes de Finanzas (CFOs) en empresas medianas (50 a 500 empleados).
- **Flujo del Engine**:
  1. **Señal & Enriquecimiento**: Apollo filtra empresas por número de empleados. Clay valida vía scraping si la empresa publicó vacantes recientes con beneficios atractivos o si tuvo un crecimiento acelerado de personal en LinkedIn (+15% en 6 meses).
  2. **Inferencia de IA (Gemini)**: Detecta la señal de crecimiento y genera un gancho centrado en retención de talento y optimización deducible fiscal.
  3. **HITL (Gate 1)**: El SDR abre Primal Sales Tool, revisa la ficha en 0 ms y ve la propuesta: *"Hola [Nombre], felicidades por el crecimiento del equipo técnico. Analizamos que un plan colectivo ajustado a startups de tecnología reduce el costo por colaborador en un 22%..."*. El SDR aprueba con `Space`.
  4. **Omnicanalidad & HITL (Gate 2)**: Smartlead envía el email. El CFO responde por LinkedIn interesado pero pidiendo ver aseguradoras aliadas. Gemini prepara 3 cuadros comparativos de cobertura. El SDR selecciona la opción óptima y envía la respuesta vía Unipile con 1 clic.

### Ejemplo 2: Venta B2B de Software a Medida y Desarrollo Cloud
- **Objetivo**: Identificar VPs de Ingeniería, CTOs y Product Owners en empresas que operan con tecnología obsoleta o que buscan escalar su infraestructura.
- **Flujo del Engine**:
  1. **Señal & Enriquecimiento**: Apollo extrae la pila tecnológica actual (ej. jQuery, PHP antiguo) o Apify detecta errores de rendimiento / vulnerabilidades en el sitio web del cliente. Clay cruza la información con reportes de rondas de inversión (TechCrunch / Crunchbase).
  2. **Inferencia de IA (Gemini)**: Construye un diagnóstico previo del costo técnico que implica no modernizar su plataforma o la arquitectura óptima para soportar su nueva etapa de fondeo.
  3. **HITL (Gate 1)**: El agente comercial revisa la tarjeta en la app local: *"Notamos que tras su reciente ronda Serie A están escalando la plataforma sobre [Tecnología]. Diseñamos un enfoque de microservicios que reduce los tiempos de latencia y costos de servidor..."*. El agente ajusta una frase para adaptar el tono y autoriza el envío.
  4. **Omnicanalidad & HITL (Gate 2)**: El prospecto responde por WhatsApp: *"¿Tienen experiencia en integraciones con SAP o arquitecturas serverless?"*. La IA consulta la base de conocimiento en Directus, extrae los dos casos de estudio correspondientes y redacta el borrador. El agente valida la respuesta y agenda la llamada técnica de descubrimiento directamente.

---

## 6. Escalabilidad Operativa y Proyección de Impacto

- **Sostenibilidad del Stack**: Los componentes pesados corren en entornos de pago por uso (Pay-as-you-go) o servidores dedicados de costo controlado (Directus + PostgreSQL + Windmill/Temporal), manteniendo el gasto operativo por debajo de los $200--$300 USD/mes en etapas iniciales.
- **Seguridad y Aislamiento de Credenciales**: Las API Keys de la infraestructura no residen en los clientes locales; se ejecutan exclusivamente en la capa de orquestación y en el microservicio backend.
- **Escalabilidad Horizontal**: Un solo agente respaldado por este Tech Stack puede gestionar un pipeline activo de miles de cuentas simultáneas con una calidad de atención personalizada que supera los estándares de la industria B2B.
