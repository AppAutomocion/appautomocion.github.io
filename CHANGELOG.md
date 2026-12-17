# Registro de cambios (CHANGELOG)

Todos los cambios relevantes de la web pública del proyecto **App Automoción · IES San José (Badajoz)** se documentarán en este archivo.

## [1.2.1] - 2026-12-18
- Laboratorio (v0.3): la lectura empieza sola al abrir la cámara, guía de tres pasos, contador de lecturas y aviso para pasar a la siguiente etiqueta. La primera apertura de la cámara se marca como «incluye permiso» para no confundir su tiempo con el de apertura.

## [1.2.0] - 2026-12-18
- **Experimentación educativa (Prevista):** integrada la participación supervisada del alumnado de CFGS prevista en el Anexo II. Inicio: aviso específico. El proyecto: nuevo objetivo, sección «Participación supervisada del alumnado de CFGS» y aclaración de que el grupo lo forman solo docentes. Diario y temporalización: marca en las sesiones 5, 9, 13 y 14 (campo opcional `alumnado` en `data/sesiones.js`). Resultados: tarjeta de valoración prevista. Se presenta como prevista, no realizada.
- **Laboratorio técnico (En proceso):** nueva subpágina `laboratorio/` con pruebas de cámara, QR y códigos de barras, hoja de etiquetas ficticias y lector de respaldo ZXing alojado en la propia web (`laboratorio/vendor/`, licencias MIT y Apache 2.0). Solo datos ficticios. Enlazada desde Inicio; el menú de 5 secciones no cambia.
- **Rendimiento:** copias ligeras de los logotipos (`logo-app-web.png`, `logo-ies-san-jose-web.png`), con la misma imagen y proporciones. Los originales se conservan sin cambios. Cada página pasa de unos 1,5 MB a unos 80 KB en logotipos.
- **Icono y vista previa:** icono de pestaña y etiquetas para compartir el enlace (título, descripción e imagen del logotipo).
- **Móvil:** las cabeceras del resumen de Inicio se apilan en pantallas estrechas.
- Inicio: el indicador «Participantes» pasa a «Docentes del GT».

## [1.1.0] - 2026-12-17
- Revisión de las cinco páginas, equipo por apellidos, cabecera móvil y pie institucional.
- Diario actualizado en las sesiones 01 y 02. La fecha de cierre del diario se separa de la planificación.
- Se retiran la demostración ficticia y los avisos repetidos.

## [1.0.1] - 2026-12-16
### Añadido / Actualizado
- **Inicio:** añadido el identificador `Grupo de Trabajo 6377` junto a la referencia al `CPR de Badajoz` en el panel «Resumen del Grupo de Trabajo».
- **El proyecto:** incorporada la sección «Identificación oficial del proyecto» con datos institucionales, marco normativo (`Instrucción 7/2026`) y enlace externo «Consultar convocatoria oficial».
- **El proyecto:** incorporada la sección «Equipo de trabajo» con las 3 tarjetas destacadas (Coordinación ITED, Dirección del centro y Jefatura de TMV) y el bloque de profesorado participante del Departamento de TMV.
- **El proyecto:** actualizada la redacción de «Metodología colaborativa» y añadido el elemento «Inteligencia artificial generativa» (Gemini en Google Workspace for Education) en «Herramientas utilizadas».
- **Pie de página común:** incorporada de forma discreta la referencia al Grupo de Trabajo 6377 · CPR de Badajoz, Coordinación ITED, curso 2026/2027 y enlace a la Instrucción 7/2026 en las 5 páginas.
- **Seguridad y privacidad:** eliminadas todas las referencias al horario semanal exacto de reunión y actualizadas las excepciones autorizadas en `AGENTS.md`.
- **Logotipos:** incluidos los dos archivos gráficos originales (`assets/img/logo-app.jpg` y `assets/img/logo-ies-san-jose.jpg`) sin modificar ni regenerar.

## [1.0.0] - 2026-12-16
### Añadido
- Primera versión funcional y responsive de la web pública compatible con GitHub Pages.
- Estructura de 5 secciones: `Inicio`, `El proyecto`, `Diario de trabajo`, `La aplicación` y `Resultados` (en desarrollo).
- Identidad visual basada en la paleta corporativa (`#005296`, `#F15A2A`, `#F2F4F7`, `#FFFFFF`).
- Separación entre diseño (`assets/css/styles.css`, `*.html`) y contenidos del diario (`data/sesiones.js`).
- Registro verídico de la Sesión 1 (realizada), Sesión 2 (en proceso) y Sesiones 3 a 15 (previstas) conforme al calendario aprobado el 03/12/2026, sin datos personales ni internos.
- Vista previa ilustrativa con datos ficticios en `aplicacion.html`.
- Documentación de mantenimiento (`README.md`) e instrucciones permanentes para asistentes de IA (`AGENTS.md`).
