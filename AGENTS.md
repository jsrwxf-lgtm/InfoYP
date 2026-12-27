# AGENTS.md — InfoYP v14 (Role-Swap Único)

## Motor y Modo
- Agente único: `infoyp-operador-unico` (`ollama/gemma4:12b`). Sin subagentes, sin `task`, sin worktrees.
- Rama: `dev` (merge a `main` solo en `ROL-05` tras QA).
- Presupuesto VRAM: 11 GB GTX 1080 Ti (`16384` ctx con `q8_0` puede tocar RAM compartida; si hay lentitud/truncamiento, bajar a `8192`).

## Rutas Canónicas (Planas, Sin Ambigüedad)
- Roles: `.opencode/roles/ROL-XX.md`
- Handoffs: `.opencode/handoffs/ROL-XX.md`
- Bitácora: `.opencode/BITACORA.md`
- Código: `index.html`, `styles.css`, `script.js`, `README.md`
- Assets intocables: `assets/desarrollo-web.jpg`, `assets/servicio-tecnico.jpg`, `assets/whatsapp-qr.svg`
- Contacto congelado: WhatsApp `56972525539` (`+56 9 7252 5539`)

## Orden Estricto (1 Rol Activo a la Vez)
`ROL-01` → `ROL-02A` → `ROL-02B` → `ROL-02C` → `ROL-03` → `ROL-04A` → `ROL-04B` → `ROL-05` → `ROL-06`

## Reglas de Ejecución y Gate
1. **Precondición:** Leer `.opencode/handoffs/<ROL_PREVIO>.md`; exigir `Locked: true` y estado terminal (`READY`, `PASS`, `PASS_WITH_WARNINGS`).
2. **Idempotencia:** Si el handoff del rol actual ya tiene `Locked: true` y estado terminal para el mismo `Task-ID` + `Run-ID`, saltar al siguiente.
3. **Anti-truncamiento (`gemma4:12b`):** Prohibido `write` completo sobre archivos existentes. Solo `edit` en bloques de 3–15 líneas (~600 chars máx. por llamada), un parche por turno.
4. **Reintentos:** Máx. 3 (`Attempt 1/3`..`3/3`) ante timeout, red/Ollama o `stop reason: length` achicando el parche. Si es `BLOCKED` funcional/técnico, detener y reportar.
5. **Cierre:** Escribir `.opencode/handoffs/ROL-XX.md` con `Locked: true` e imprimir `FINAL_HANDOFF_WRITTEN: true`.
