# AGENTS.md — InfoYP (Web Estática — Ejecución Secuencial v12)

Reglas globales de ejecución **100% secuencial** para **OpenCode** en **InfoYP**.

## Motor IA Único
- **Todos los agentes (`01` → `06`):** `ollama/gemma4:12b`
  *(Sin cambios de modelo ni expulsión de VRAM/RAM entre pasos).*

## Reglas de Ejecución
1. **Concurrencia 1 (`max_concurrent_subagents: 1`):** Nunca ejecutar dos agentes en paralelo ni usar worktrees paralelos. Todo ocurre en la rama `dev`.
2. **Orden estricto:** `01` → `02a` → `02b` → `02c` → `03` → `04a` → `04b` → `05` → `06`.
3. **Gate de Handoff:** El agente `N+1` solo inicia si el handoff de `N` tiene estado terminal (`READY`, `PASS`, `PASS_WITH_WARNINGS`) y `Locked: true`. Si `N` termina en `BLOCKED` funcional/técnico, detener y reportar.
4. **Reintentos por fallo de invocación:** Máximo **3 intentos** (`Attempt 1/3` → `3/3`) por `Task-ID` y `Run-ID` ante timeout, error de red/Ollama, sesión abortada o handoff faltante/`Locked: false`. Prohibido relanzar si ya existe `Locked: true` con estado terminal. Tras 3 fallos de invocación, marcar `BLOCKED` y escalar.
5. **Cierre inmediato:** Al guardar su handoff terminal con `Locked: true`, imprimir `FINAL_HANDOFF_WRITTEN: true` y finalizar sin llamar más herramientas.

## Contratos del Proyecto
- Stack: HTML5 + CSS3 + Vanilla JS (`index.html`, `styles.css`, `script.js`).
- Preservar `assets/` (`desarrollo-web.jpg`, `servicio-tecnico.jpg`, `whatsapp-qr.svg`), IDs/clases congelados y URLs de WhatsApp (`56972525539`).
- Ramas: `dev` (desarrollo) | `main` (producción).
