/**
 * ============================================================================
 * DATOS DEL PROYECTO Y DIARIO DE TRABAJO
 * App Automoción · IES San José (Badajoz) · Curso 2026/2027
 * ============================================================================
 * Cómo actualizar este archivo:
 * 1. Cambia el campo "estado" de una sesión a:
 *      - "realizada"
 *      - "en-proceso"
 *      - "prevista"
 * 2. Actualiza "resumen" y el array "acuerdos" con información pública.
 * 3. Para añadir imágenes autorizadas o ilustrativas, añade objetos en "imagenes":
 *      {
 *        src: "assets/img/nombre-archivo.jpg",
 *        alt: "Descripción accesible de la imagen",
 *        pie: "Pie de foto descriptivo",
 *        ilustrativa: true
 *      }
 * 4. Campo opcional "alumnado": experimentación educativa prevista con alumnado
 *    de CFGS en esa sesión (el alumnado no forma parte del GT).
 * 5. REGLA DE PRIVACIDAD: No incluir nombres personales, NIFs, firmas,
 *    ubicaciones reales del taller, planos, existencias reales ni enlaces privados.
 */

window.PROYECTO_CONFIG = {
  nombre: "App Automoción",
  centro: "IES San José",
  localidad: "Badajoz",
  curso: "2026/2027",
  horasTotales: 30,
  sesionesTotales: 15,
  participantes: 8, // docentes del GT; el alumnado no se cuenta como participante
  versionWeb: "1.2.1",
  ultimaActualizacion: "17/12/2026"
};

window.PROYECTO_SESIONES = [
  {
    numero: 1,
    fecha: "03/12/2026",
    tramo: "Tramos del 25/11, 02/12 y 03/12/2026",
    horas: 2,
    titulo: "Acuerdos iniciales, organización del grupo y calendario",
    estado: "realizada",
    resumen: "Organizamos el grupo de trabajo de la Familia Profesional de Transporte y Mantenimiento de Vehículos (TMV), aprobamos el calendario de las 15 sesiones y valoramos las primeras propuestas de logotipo.",
    acuerdos: [
      "Organizar las sesiones en bloques de trabajo colaborativo de acuerdo con la disponibilidad común del grupo y la temporalización aprobada.",
      "Aprobar la temporalización de las 15 sesiones (30 horas totales) para el curso 2026/2027.",
      "Crear un portafolio del proyecto en Google Sites y una unidad compartida en Google Drive para la documentación interna.",
      "Valorar las propuestas de logotipo y paleta cromática tomando como referencia la identidad visual del IES San José.",
      "El Departamento de Fabricación Mecánica solicitó incorporarse al grupo cuando ya había finalizado el plazo. Dejamos constancia de su interés para el próximo curso."
    ],
    imagenes: []
  },
  {
    numero: 2,
    fecha: "16/12/2026",
    fechaCierre: "18/12/2026",
    horas: 2,
    titulo: "Identidad visual, web del proyecto y organización de los talleres",
    estado: "en-proceso",
    resumen: "Hemos trabajado en la imagen y la estructura de la aplicación, acordado cómo clasificar los espacios de los talleres y publicado la primera versión de la web.",
    acuerdos: [
      "Definición de la identidad visual y de la estructura general de la aplicación.",
      "Establecimiento de las categorías de zonas (aulas o espacios) y de ubicaciones (armarios y dependencias).",
      "Publicación de la versión inicial (v1.0.0) de la web pública de seguimiento del proyecto."
    ],
    imagenes: []
  },
  {
    numero: 3,
    fecha: "13/01/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Registro y clasificación de herramientas y equipos",
    estado: "prevista",
    resumen: "Definición de familias, categorías, fichas técnicas y criterios homogéneos de catalogación de herramientas y equipamiento de taller.",
    acuerdos: [],
    imagenes: []
  },
  {
    numero: 4,
    fecha: "27/01/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Formularios de alta, consulta y búsqueda",
    estado: "prevista",
    resumen: "Diseño de formularios ágiles para dispositivos móviles y tabletas que faciliten el alta, la consulta rápida y el filtrado de elementos.",
    acuerdos: [],
    imagenes: []
  },
  {
    numero: 5,
    fecha: "03/02/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Asociación a ubicaciones e identificación mediante QR",
    estado: "prevista",
    resumen: "Diseño del modelo interno de codificación y etiquetado mediante códigos QR para vincular cada recurso a su espacio de almacenamiento privado.",
    acuerdos: [],
    alumnado: "Preparación de una actividad práctica supervisada en la que el alumnado de CFGS localice herramientas y ubicaciones mediante códigos QR.",
    imagenes: []
  },
  {
    numero: 6,
    fecha: "17/02/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Esquema interno del taller y comprobación de registros",
    estado: "prevista",
    resumen: "Verificación de la coherencia de los registros en el entorno privado de inventario y comprobación de la organización interna por zonas.",
    acuerdos: [],
    imagenes: []
  },
  {
    numero: 7,
    fecha: "24/02/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Pruebas de utilización compartida en ambos turnos",
    estado: "prevista",
    resumen: "Validación del uso simultáneo y coordinado de la aplicación por el profesorado en los turnos de mañana y tarde.",
    acuerdos: [],
    imagenes: []
  },
  {
    numero: 8,
    fecha: "03/03/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Identificación y lectura de códigos QR y de barras",
    estado: "prevista",
    resumen: "Pruebas de escaneo directo desde cámaras de teléfonos móviles y tabletas para agilizar las consultas e inventariado.",
    acuerdos: [],
    imagenes: []
  },
  {
    numero: 9,
    fecha: "10/03/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Registro de fungibles y comprobación del sistema",
    estado: "prevista",
    resumen: "Incorporación de la lógica específica para materiales fungibles y consumibles de taller, diferenciándolos del equipamiento inventariable.",
    acuerdos: [],
    alumnado: "Preparación de una actividad práctica supervisada de alta de materiales fungibles con lectores de códigos de barras y consulta de existencias por el alumnado de CFGS.",
    imagenes: []
  },
  {
    numero: 10,
    fecha: "17/03/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Gestión de entradas y salidas de inventario",
    estado: "prevista",
    resumen: "Implementación del registro de movimientos, préstamos, devoluciones y reposiciones de material.",
    acuerdos: [],
    imagenes: []
  },
  {
    numero: 11,
    fecha: "07/04/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Control de existencias y cambios de ubicación",
    estado: "prevista",
    resumen: "Ajuste del cálculo automático de disponibilidad y trazabilidad ante traslados internos de herramientas o equipos.",
    acuerdos: [],
    imagenes: []
  },
  {
    numero: 12,
    fecha: "14/04/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Alertas de existencias mínimas, deterioro o pérdida",
    estado: "prevista",
    resumen: "Configuración de avisos automáticos ante niveles bajos de fungibles y registro de incidencias por avería, deterioro o extravío.",
    acuerdos: [],
    imagenes: []
  },
  {
    numero: 13,
    fecha: "21/04/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Pruebas de movimientos y resolución de incidencias",
    estado: "prevista",
    resumen: "Simulación integral del flujo de trabajo en el taller, detección de fallos y optimización de la experiencia de uso.",
    acuerdos: [],
    alumnado: "Actividad práctica supervisada con alumnado de CFGS: registro de préstamos, devoluciones y cambios de ubicación, y comunicación de incidencias.",
    imagenes: []
  },
  {
    numero: 14,
    fecha: "05/05/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Evaluación, pruebas finales y documentación de uso",
    estado: "prevista",
    resumen: "Pruebas de aceptación, elaboración de guías de uso para el profesorado y documentación técnica de mantenimiento.",
    acuerdos: [],
    alumnado: "Valoración de las actividades realizadas con el alumnado de CFGS como parte de la evaluación de la utilidad del sistema.",
    imagenes: []
  },
  {
    numero: 15,
    fecha: "12/05/2027",
    tramo: "Prevista",
    horas: 2,
    titulo: "Valoración final, recopilación de evidencias y cierre",
    estado: "prevista",
    resumen: "Evaluación global del grupo de trabajo, redacción de conclusiones, recopilación de evidencias y publicación de resultados transferibles.",
    acuerdos: [],
    imagenes: []
  }
];
