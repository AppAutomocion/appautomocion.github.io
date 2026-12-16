# AGENTS.md — Instrucciones permanentes de mantenimiento asistido por IA

Este documento establece las normas obligatorias que debe cumplir cualquier asistente de IA o desarrollador al realizar modificaciones futuras sobre la web pública **App Automoción · IES San José (Badajoz)**.

## 1. Reglas permanentes inalterables

1. **No modificar la identidad visual sin autorización expresa.**
   - Paleta oficial obligatoria:
     - Azul corporativo: `#005296`
     - Naranja corporativo: `#F15A2A`
     - Gris claro: `#F2F4F7`
     - Blanco: `#FFFFFF`
2. **No regenerar, reinterpretar ni alterar los logotipos.**
   - Usar siempre los archivos originales ubicados en `assets/img/logo-app.png` y `assets/img/logo-ies-san-jose.png`.
   - Mantener el logotipo oficial del centro en el pie de página.
3. **Respetar la denominación oficial del centro.**
   - Escribir siempre **IES San José**, sin puntos entre las siglas, salvo dentro de la imagen del logotipo oficial intacto.
4. **No cambiar la estructura de navegación.**
   - Conservar las 5 secciones principales: `Inicio`, `El proyecto`, `Diario de trabajo`, `La aplicación` y `Resultados`.
5. **Actualizar exclusivamente los contenidos solicitados.**
   - No reconstruir páginas completas ni reescribir estilos globales cuando solo se pida añadir una sesión, imagen o texto.
6. **Conservar todas las funcionalidades existentes.**
   - Mantener los filtros del diario, el cálculo automático de progreso, la tabla dinámica de temporalización, el menú responsive y la accesibilidad.
7. **No inventar avances, reuniones ni resultados.**
   - Toda la información debe proceder de acuerdos o documentación proporcionada por el grupo de trabajo.
8. **Marcar claramente el estado de lo pendiente.**
   - Usar las etiquetas «En desarrollo», «En proceso» o «Previsto» en apartados o sesiones aún no concluidas.
9. **Mantener un registro de versiones y cambios.**
   - Registrar toda modificación relevante en `CHANGELOG.md` y actualizar `versionWeb` / `ultimaActualizacion` en `data/sesiones.js`.

## 2. Seguridad y privacidad (obligatorio en cada cambio)

La web es pública; el inventario real es privado. **Queda estrictamente prohibido publicar:**
- Ubicaciones reales de herramientas, armarios o maquinaria.
- Mapas o planos del taller.
- Existencias o cantidades reales.
- Fotografías que permitan identificar la distribución interna de las instalaciones.
- Datos personales (nombres completos, NIFs, correos, teléfonos), firmas, credenciales o identificadores internos administrativos.
- Enlaces a bases de datos, hojas de cálculo o aplicaciones privadas.

Toda captura demostrativa o imagen ilustrativa debe emplear datos ficticios e identificarse explícitamente cuando pueda confundirse con instalaciones o registros reales.

### Excepciones autorizadas expresamente
Se autoriza únicamente la publicación de los siguientes datos institucionales:
- El identificador oficial del **Grupo de Trabajo 6377**.
- La referencia normativa (**Instrucción 7/2026**) y su enlace público oficial.
- Los nombres y cargos profesionales de los participantes cuya publicación haya sido autorizada expresamente, sin incluir fotografías personales, correos electrónicos individuales, NIFs, firmas ni horarios semanales exactos de reunión.

## 3. Convenciones técnicas

- **Stack:** HTML5, CSS3 y JavaScript puro, compatible con GitHub Pages y con apertura directa en local.
- **Sin dependencias innecesarias ni servicios de pago.**
- **Rutas relativas:** usar siempre rutas relativas (`assets/css/styles.css`, `data/sesiones.js`, etc.).
- **Separación de contenidos y diseño:** para añadir o modificar sesiones, editar únicamente `data/sesiones.js` y añadir imágenes en `assets/img/`.
