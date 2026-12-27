# AGENTS.md — InfoYP (Web Estática — Ejecución Secuencial v8)

Instrucciones globales de ejecución **100% secuencial** para **OpenCode** en el proyecto **InfoYP**, con **recuperación controlada ante fallos de invocación** (sin bloqueo `SINGLE-SHOT` rígido si una llamada falla o queda incompleta).

## Asignación de Motores IA
- **Codificación y Auditoría de Código (`02a`, `02b`, `02c`, `03`):** `ollama/freehuntx/qwen-coder:8b`
- **Orquestación, QA, DevOps y Docs (`01`, `04a`, `04b`, `05`, `06`):** `ollama/nemotron-3.5-bolt:e4b`

## Reglas de Ejecución Secuencial y Recuperación
1. **Un solo agente activo a la vez (`max_concurrent_subagents: 1`):** Nunca lanzar dos o más subagentes simultáneamente.
2. **Orden obligatorio (cadena estricta):**
   `01` → `02a` → `02b` → `02c` → `03` → `04a` → `04b` → `05` → `06`
3. **Gate de avance:** El agente `N+1` solo puede iniciar cuando el agente `N` haya guardado su handoff con estado terminal (`READY`, `PASS` o `PASS_WITH_WARNINGS`) y `Locked: true`. Si un agente termina en `BLOCKED` funcional/técnico (no por fallo de invocación), se detiene y se reporta al usuario.
4. **Reintentos ante fallo de invocación (sin bucle por ola):**
   - Si una invocación falla por timeout, error de red/Ollama, sesión abortada o handoff incompleto/faltante (`Locked: false` o `IN_PROGRESS`), se permite **reintentar el mismo agente** incrementando `Attempt` (máximo **3 intentos** por `Task-ID` y `Run-ID`).
   - **Prohibido relanzar en bucle** un agente cuyo handoff ya tenga `Locked: true` y estado terminal (`READY`, `PASS`, `PASS_WITH_WARNINGS`, `BLOCKED`).
   - Si tras 3 intentos sigue fallando la invocación, marcar `BLOCKED` (motivo: fallo de invocación) y escalar al usuario.
5. **Sin worktrees paralelos:** Todo ocurre secuencialmente en la rama `dev`; `05-commit-devops` gestiona el commit y el merge a `main`.
6. **Cierre inmediato al completar:** Al guardar su handoff terminal con `Locked: true`, el subagente imprime `FINAL_HANDOFF_WRITTEN: true` y termina su turno sin llamar más herramientas ni subagentes.

## Reglas del Proyecto
- Stack: **HTML5 + CSS3 + Vanilla JavaScript** (sin frameworks innecesarios).
- Mantener separación estricta entre `index.html`, `styles.css` y `script.js`.
- No eliminar ni renombrar archivos en `assets/` (`desarrollo-web.jpg`, `servicio-tecnico.jpg`, `whatsapp-qr.svg`) sin actualizar sus referencias.
- Rama de desarrollo: `dev` | Rama de producción: `main`.
