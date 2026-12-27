# AGENTS.md — InfoYP (Web Estática)

Instrucciones globales de ejecución para **OpenCode** en el proyecto **InfoYP**.

## Asignación de Motores IA
- **Programación (Ola 1 — HTML, CSS, JS):** `ollama/freehuntx/qwen-coder:8b`
- **Orquestación, Auditoría, QA, DevOps y Docs (Olas 0, 2 y 3):** `ollama/nemotron-3.5-bolt-e4b`

## Reglas del Proyecto
- Stack: **HTML5 + CSS3 + Vanilla JavaScript** (sin frameworks innecesarios).
- Mantener separación estricta entre `index.html`, `styles.css` y `script.js`.
- No eliminar ni renombrar archivos en `assets/` (`desarrollo-web.jpg`, `servicio-tecnico.jpg`, `whatsapp-qr.svg`) sin actualizar sus referencias.
- Rama de desarrollo: `dev` | Rama de producción: `main`.

## Flujo Paralelo por Olas (DAG)
1. **Ola 0 (Secuencial — `nemotron-3.5-bolt-e4b`):** `@01-arquitecto-web` define contratos DOM/CSS/JS y criterios de aceptación.
2. **Ola 1 (Paralelo con File Lock — `freehuntx/qwen-coder:8b`):**
   - `@02a-dev-html-seo` → SOLO `index.html`
   - `@02b-dev-css-ui` → SOLO `styles.css`
   - `@02c-dev-js-logic` → SOLO `script.js`
3. **Ola 2 (Paralelo Read-Only tras integrar en `dev` — `nemotron-3.5-bolt-e4b`):**
   - `@03-auditor-seguridad`
   - `@04a-qa-responsive`
   - `@04b-qa-funcional`
4. **Ola 3 (Cierre — `nemotron-3.5-bolt-e4b`):**
   - `@05-commit-devops` (merge, limpieza de worktrees, commit/tag)
   - `@06-documentador-tecnico` (`README.md`, `PIPELINE.md` y bitácora consolidada)

## Handoffs
- Cada agente escribe **únicamente** en `.opencode/agents/handoffs/<agente>.md` usando `.opencode/agents/handoffs/_TEMPLATE.md`.
- La documentación de coordinación vive en `.opencode/docs/` para no mezclarse con agentes ejecutables.
