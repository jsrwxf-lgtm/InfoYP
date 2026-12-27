# InfoYP - Web Estática

Este proyecto implementa una aplicación web estática utilizando un stack moderno, minimalista y eficiente.

## 🛠️ Stack Tecnológico
*   **HTML5**: Estructura semántica.
*   **CSS3**: Estilos y diseño responsive (incluyendo tokens CSS).
*   **Vanilla JavaScript**: Lógica de negocio sin frameworks pesados.

## 📁 Estructura del Proyecto
La separación de responsabilidades es estricta:
*   `index.html`: Contratos DOM y SEO.
*   `styles.css`: UI, layout responsive y transiciones.
*   `script.js`: Lógica de negocio en Vanilla JS.
*   `assets/`: Contiene imágenes y recursos estáticos (`desarrollo-web.jpg`, `servicio-tecnico.jpg`, `whatsapp-qr.svg`). **Advertencia: No eliminar ni renombrar archivos en `assets/` sin actualizar sus referencias.**

## 🚀 Flujo de Desarrollo (Pipeline)
El desarrollo sigue un flujo en cascada definido en `PIPELINE.md` (OpenCode Ready v4):
1.  **Ola 0:** Planificación y Contratos (`@01-arquitecto-web`).
2.  **Ola 1:** Implementación Paralela (`@02a-dev-html-seo`, `@02b-dev-css-ui`, `@02c-dev-js-logic`). Se sincroniza en rama `dev`.
3.  **Ola 2:** Validación Paralela (Read-Only) (`@03-auditor-seguridad`, `@04a-qa-responsive`, `@04b-qa-funcional`).
4.  **Ola 3:** Cierre y Release (`@05-commit-devops` y `@06-documentador-tecnico`).

## 🌿 Gestión de Ramas
*   **Desarrollo:** `dev`
*   **Producción:** `main`

## 📜 Protocolo de Coordinación
Consulte `.opencode/docs/00-coordination-protocol.md` para el detalle del proceso de agentes.