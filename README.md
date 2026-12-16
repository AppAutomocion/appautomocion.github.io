# App Automoción · IES San José (Badajoz)

Web pública de presentación, difusión y seguimiento del grupo de trabajo sobre digitalización de la gestión del inventario de los talleres de Automoción del **IES San José** de Badajoz (curso 2026/2027).

- **Repositorio:** `https://github.com/AppAutomocion/appautomocion.github.io`
- **Dominio definitivo previsto:** `appautomocion.sanjosebadajoz.com`
- **Tecnología:** HTML5, CSS3 y JavaScript puro (sin dependencias externas ni servicios de pago).

---

## 1. Estructura del proyecto

```text
.
├── index.html                   # Inicio (presentación, indicadores y accesos)
├── proyecto.html                # El proyecto (justificación, objetivos, metodología, herramientas, temporalización)
├── diario.html                  # Diario de trabajo (filtros y cronología dinámica)
├── aplicacion.html              # La aplicación (funcionalidades y ejemplo con datos ficticios)
├── resultados.html              # Resultados (actualmente en desarrollo)
├── data/
│   └── sesiones.js              # Archivo central de datos de las 15 sesiones (editar aquí para actualizar avances)
├── assets/
│   ├── css/styles.css           # Hoja de estilos corporativa y responsive
│   ├── js/main.js               # Navegación, progreso automático y tabla de temporalización
│   ├── js/diario.js             # Renderizado y filtros del diario de trabajo
│   └── img/                     # Logotipos originales e imágenes autorizadas
├── .nojekyll                    # Desactiva procesamiento Jekyll en GitHub Pages
├── CNAME.example                # Plantilla para activar el dominio propio
├── CHANGELOG.md                 # Registro de versiones y cambios
├── AGENTS.md                    # Reglas permanentes para futuras modificaciones asistidas por IA
└── README.md                    # Esta guía
```

---

## 2. Colocar los logotipos originales (paso obligatorio antes de publicar)

Para respetar los logotipos originales sin regenerarlos ni alterar sus proporciones:

1. Copia el logotipo original de la aplicación en `assets/img/logo-app.png`.
2. Copia el logotipo oficial del IES San José en `assets/img/logo-ies-san-jose.png`.

La web detectará ambos archivos automáticamente y los mostrará sin deformar sus proporciones.

---

## 3. Cómo actualizar el Diario de trabajo (sin tocar el diseño)

Para añadir avances de una sesión o incorporar fotografías:

1. Abre el archivo `data/sesiones.js`.
2. Localiza la sesión correspondiente (`numero: 2`, `numero: 3`, etc.).
3. Cambia `"estado"` a `"realizada"`, `"en-proceso"` o `"prevista"`.
4. Actualiza `"resumen"` y añade elementos a la lista `"acuerdos"`.
5. Si deseas añadir imágenes autorizadas o ilustrativas, cópialas en `assets/img/` y añádelas al array `"imagenes"`:

```js
imagenes: [
  {
    src: "assets/img/sesion-03-ejemplo.jpg",
    alt: "Descripción accesible de la imagen",
    pie: "Captura de prueba con datos ficticios",
    ilustrativa: true
  }
]
```

6. Actualiza el archivo `CHANGELOG.md` indicando la fecha y el cambio realizado.

> **Importante:** Al actualizar `data/sesiones.js`, se actualizan automáticamente la barra de progreso en `index.html`, la tabla de temporalización en `proyecto.html` y las tarjetas con filtros en `diario.html`.

---

## 4. Publicación en GitHub Pages

1. Descomprime el archivo ZIP y sube todo el contenido de la carpeta al repositorio `AppAutomocion/appautomocion.github.io` (rama `main`, raíz `/`).
2. En GitHub, ve a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda los cambios. En 1–2 minutos la web estará disponible en `https://appautomocion.github.io`.

### Activación del dominio definitivo (`appautomocion.sanjosebadajoz.com`)
Cuando el registro DNS `CNAME` del centro apunte a `appautomocion.github.io`:
1. Renombra el archivo `CNAME.example` a `CNAME`.
2. En **Settings → Pages**, verifica el dominio personalizado y activa **Enforce HTTPS**.

---

## 5. Seguridad y privacidad

Esta web es **pública**. Antes de subir cualquier texto o imagen, comprueba que **NO** contiene:
- Ubicaciones reales de herramientas o maquinaria.
- Mapas o planos reales del taller.
- Existencias o cantidades reales.
- Fotografías que revelen la distribución interna de las instalaciones.
- Datos personales, NIFs, firmas, credenciales o identificadores internos.
- Enlaces a hojas de cálculo, carpetas de Drive o aplicaciones privadas.
