# InfoYP | Reglas permanentes
Proyecto web HTML/CSS/JS. Solo rama dev. Proteger main, assets/, QR, numeros y enlaces wa.me/56972525539. Sin commit/push/merge/deploy sin autorizacion.
Builder solo coordina y escribe handoffs. Para iniciar un subagente, usar la herramienta `subagent` sin `sessionID`. Nunca inventar identificadores de sesion. Un `Subagent session not found` es un ERROR, nunca un resultado exitoso. Solo resultados reales con evidencia permiten avanzar. Los hijos no escriben handoffs ni delegan. No eliminar secciones oscuras permanentes de marca al retirar el modo oscuro opcional. No declarar DONE sin implementacion y QA verificadas.

## Sincronización multiagente
builder es el único coordinador del pipeline.
1. Solo un subagente dependiente activo por tarea.
2. No iniciar otra etapa mientras exista PENDING_SESSION.
3. No inventar sessionID ni incluirlo en delegaciones nuevas.
4. state=completed no equivale a PASS.
5. IN_PROGRESS no permite avanzar.
6. PASS requiere evidencia verificable.
7. TASK_ID y RUN_ID son inmutables.
8. FAIL y BLOCKED detienen etapas dependientes.
9. Después de PASS válido, continuar automáticamente.
10. Los subagentes no modifican handoffs.
11. builder no modifica código fuente.
12. No declarar DONE sin SECURITY y QA satisfactorios.
13. Tras compactación, recuperar el estado desde el handoff.
14. No realizar commit, push, merge ni despliegues automáticos.
15. verificar siempre para los subagentes los permisos de edicion de los archivos antes de redactar promt.
16. debes seguir estrictamente las reglas de agentes y subagentes, no se permite improvisar.
17. un subagente solo se deve de invocar para modificar el archivo solicitado, si es mas de un archivo a editar realizar el proceso de manera secuencial con otro agente adecuado.