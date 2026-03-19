/* ============================================
   BIBLIOTECA DIGITAL — App Logic
   ============================================ */

// ── Base path for file:// links ──
// Use local storage if available, fallback to the default requested path
let BASE_PATH = localStorage.getItem("biblioteca_base_path") || "file:///c:/Users/PC/Desktop/yoseph proy/";


// ── Data: Complete directory tree with actual disk names ──
const library = [
  {
    name: "Big Data",
    folder: "Big data",
    icon: "📊",
    accent: "#6366f1",
    tag: "Data Science",
    files: [
      { name: "Unidad 1 - Que es un dato.pdf", disk: "Unidad 1 -Que es un dato.pdf", size: 7011509 },
      { name: "Unidad 2 - Las 3 +V del Big Data.pdf", disk: "Unidad 2 - Las 3 +V del Big Data.pdf", size: 1054992 },
      { name: "Unidad 3 - Y donde se almacenan los datos.pdf", disk: "Unidad 3 - Y donde se almacenan los datos.pdf", size: 10703610 },
      { name: "Unidad 4 - El arte de interpretar datos.pdf", disk: "Unidad 4 -El arte de interpretar datos.pdf", size: 8574979 },
      { name: "Unidad 5 - La Big Data en la Actualidad.pdf", disk: "Unidad 5 - La Big Data en la Actualidad.pdf", size: 964466 },
      { name: "Unidad 6 - Big Data y el alcance laboral.pdf", disk: "Unidad 6 - Big Data y el alcance laboral.pdf", size: 955613 },
      { name: "Unidad 7 - Un pequeño ejemplo de Big Data.pdf", disk: "Unidad 7 - Un peque_o ejemplo de Big Data.pdf", size: 5100060 }
    ]
  },
  {
    name: "Dibujo",
    folder: "Dibujo",
    icon: "✏️",
    accent: "#f59e0b",
    tag: "Diseño",
    files: [
      { name: "Ejercicios AutoCAD 2015.pdf", disk: "5414-CEBOLLA-Ejercicios-AutoCAD-2015.pdf", size: 8783030 },
      { name: "Dibujo artístico - Básico.pdf", disk: "Dibujo_artístico_-_Básico.pdf", size: 4114456 }
    ]
  },
  {
    name: "Diseño Web HTML5 y WordPress",
    folder: "Diseño Web Html 5 Y Wordpress",
    icon: "🌐",
    accent: "#3b82f6",
    tag: "Desarrollo Web",
    files: [
      { name: "Clase 1 - Introducción al Diseño web HTML5 + CSS.pdf", disk: "Clase 1 -Introducción al Diseño web HTML5 + CSS (1).pdf", size: 2008455 },
      { name: "UNIDAD 2 - PLATAFORMA.pdf", disk: "UNIDAD 2 - PLATAFORMA.pdf", size: 3494817 },
      { name: "Clase 3 - Introducción a WordPress.pdf", disk: "Clase 3- Introducción a Wordpress.pdf", size: 1824070 },
      { name: "Unidad 4 - Plataforma.pdf", disk: "Unidad  4- Plataforma.pdf", size: 4551862 },
      { name: "Clase 5 - Agregando contenido al sitio.pdf", disk: "Clase 5- Agregando contenido al sitio.pdf", size: 3250485 },
      { name: "Clase 6 - Creando nuestro proyecto.pdf", disk: "Clase 6 -Creando nuestro proyecto.pdf", size: 1351928 }
    ]
  },
  {
    name: "Excel Básico",
    folder: "Excel bacico",
    icon: "📗",
    accent: "#10b981",
    tag: "Office",
    files: [
      { name: "Unidad 1 Excel 2019.pdf", disk: "Unidad 1 Excel 2019.pdf", size: 754663 },
      { name: "Unidad 2 - Trabajar con Libros.pdf", disk: "Unidad 2 - Trabajar con Libros.pdf", size: 914036 },
      { name: "Unidad 3 - Formatos.pdf", disk: "Unidad 3 - Formatos.pdf", size: 1091833 },
      { name: "Unidad 4 - Planteamiento de una Fórmula.pdf", disk: "Unidad 4 - Planteamiento de una Fórmula.pdf", size: 766596 },
      { name: "Unidad 5 - Diseño de Página.pdf", disk: "Unidad 5 - Diseño de Página.pdf", size: 746126 },
      { name: "Unidad 6 - Gráficos.pdf", disk: "Unidad 6 - Gráficos.pdf", size: 807588 },
      { name: "Glosario.pdf", disk: "Glosario.pdf", size: 261981 }
    ]
  },
  {
    name: "Excel Dinámico",
    folder: "Excel Dinamico",
    icon: "📊",
    accent: "#14b8a6",
    tag: "Office Avanzado",
    children: [
      {
        name: "Alumno",
        folder: "Alumno",
        icon: "🎓",
        files: [
          { name: "Gestión de Datos con Excel", type: "folder", disk: "Gestión de Datos con Excel", size: 0, note: "19 archivos" }
        ]
      },
      {
        name: "Profesor",
        folder: "prof",
        icon: "👨‍🏫",
        files: [
          { name: "Gestión de Datos con Excel", type: "folder", disk: "Gestión de Datos con Excel", size: 0, note: "19 archivos" }
        ]
      }
    ],
    files: []
  },
  {
    name: "Excel Financiero",
    folder: "Excel financiero",
    icon: "💰",
    accent: "#059669",
    tag: "Finanzas",
    files: [
      { name: "Ejercicio 1 Excel Básico.xlsx", disk: "Ejercicio 1 Excel Básico.xlsx", size: 129039 },
      { name: "Ejercicio 2 Excel 2019.xlsx", disk: "Ejercicio 2 Excel 2019.xlsx", size: 87728 },
      { name: "Ejercicio 3 - Excel 2019.xlsx", disk: "Ejercicio 3 - Excel 2019.xlsx", size: 83554 },
      { name: "Ejercicio 4 - Excel 2019.xlsx", disk: "Ejercicio 4 - Excel 2019.xlsx", size: 20655 },
      { name: "Ejercicio 5 - Excel 2019.xlsx", disk: "Ejercicio 5 - Excel 2019.xlsx", size: 89922 },
      { name: "Ejercicio 6 - Excel 2019.xlsx", disk: "Ejercicio 6 - Excel 2019.xlsx", size: 85487 },
      { name: "Actividad de Aprendizaje 1 - 30%.xlsx", disk: "Actividad de Aprendizaje 1 - 30%.xlsx", size: 666264 },
      { name: "Actividad de Aprendizaje 2 - 30%.xlsx", disk: "Actividad de Aprendizaje 2 - 30%.xlsx", size: 670546 },
      { name: "Actividad de Aprendizaje 3 - 15%.xlsx", disk: "Actividad de Aprendizaje 3 - 15%.xlsx", size: 670040 },
      { name: "Actividad de Aprendizaje 4 - 15%.xlsx", disk: "Actividad de Aprendizaje 4 - 15%.xlsx", size: 668620 },
      { name: "Descargar - Tarea1.docx", disk: "Descargar - Tarea1.docx", size: 6176 },
      { name: "Descargar - Tarea 2.docx", disk: "Descargar - Tarea 2.docx", size: 5519 },
      { name: "Evaluacion_Final Excel Básico.xlsx", disk: "Evaluacion_Final Excel Básico.xlsx", size: 45967 }
    ]
  },
  {
    name: "Inglés",
    folder: "Ingles",
    icon: "🇬🇧",
    accent: "#ec4899",
    tag: "Idiomas",
    files: [
      { name: "Inglés Para Dummies.pdf", disk: "Inglés Para Dummies ( PDFDrive ).pdf", size: 10584926 },
      { name: "Inglés fluido.pdf", disk: "Inglés fluido.pdf", size: 877995 },
      { name: "Everything You Need.pdf", disk: "everything-you-need.pdf", size: 40438220 },
      { name: "Word by Word Picture Dictionary.pdf", disk: "Word_by_Word_Picture_Dictionary_NEW.pdf", size: 42971709 },
      { name: "Diccionario Visual Español-Inglés-Persa-Ucraniano.pdf", disk: "14304Diccionario_Visual_Basico_Espanol-Ingles-Persa-Ucraniano.pdf", size: 5206579 },
      { name: "Diccionario Visual 9.pdf", disk: "pdfcoffee.com_diccionario-visual-9-pdf-free.pdf", size: 6303744 },
      { name: "Larousse Diccionario Visual Español-Inglés 10.pdf", disk: "pdfcoffee.com_larousse-diccionario-visual-espaol-ingles-10-pdf-free.pdf", size: 60599335 },
      { name: "Adventures of Tom Sawyer.pdf", disk: "adventuresoftoms00twaiiala.pdf", size: 22263883 }
    ]
  },
  {
    name: "JavaScript",
    folder: "js",
    icon: "⚡",
    accent: "#eab308",
    tag: "Programación",
    files: [
      { name: "book js.pdf", disk: "book js.pdf", size: 2041229 }
    ]
  },
  {
    name: "Mantenimiento",
    folder: "Mantenimiento",
    icon: "🔧",
    accent: "#64748b",
    tag: "Industrial",
    files: [
      { name: "Unidad 1 - Que es Mantenimiento y sus tipos.pdf", disk: "Unidad 1 Que es Mantenimiento y sus tipos.pdf", size: 276163 },
      { name: "Unidad 2 - Mantenimiento vrs Administración del Mantenimiento.pdf", disk: "Unidad 2 Mantenimiento vrs Administracion del MANtenimiento.pdf", size: 333956 },
      { name: "Unidad 3 - Mantenimiento Productivo Total.pdf", disk: "Unidad 3 Mantenimiento Productivo Total.pdf", size: 336247 },
      { name: "Unidad 4 - 5S aplicadas en el mantenimiento.pdf", disk: "Unidad 4 5S aplicadas en el mantenimiento.pdf", size: 327689 },
      { name: "Unidad 5 - Plan de Mantenimiento y para que sirve.pdf", disk: "Unidad 5 Plan de Mantenimiento y para que sirve.pdf", size: 274699 },
      { name: "water_delivery.db", disk: "water_delivery.db", size: 12288 }
    ]
  },
  {
    name: "Matemáticas",
    folder: "Matematicas",
    icon: "🔢",
    accent: "#8b5cf6",
    tag: "Ciencias",
    files: [
      { name: "1 - Entrenamiento Básico en Matemática para el trabajo.pdf", disk: "1-Entrenamiento Básico en Matemática para el trabajo.pdf", size: 8193064 },
      { name: "2 - Operaciones matemáticas en el trabajo.pdf", disk: "2-Operaciones matemáticas en el trabajo.pdf", size: 3921745 },
      { name: "3 - Introducción a las medidas básicas para el trabajo.pdf", disk: "3 - Introducción a las medidas básicas para el trabajo.pdf", size: 2828963 },
      { name: "4 - Proporciones y Porcentajes.pdf", disk: "4 - Proporciones y Porcenyajes.pdf", size: 9661870 },
      { name: "5 - Estadística aplicada al trabajo.pdf", disk: "5 - Estadistica aplicada al trabajo.pdf", size: 2059090 },
      { name: "6 - Aplicaciones para resolver problemas matemáticas.pdf", disk: "6 - Aplicaciones para resolver de problemas matematicas.pdf", size: 3178439 },
      { name: "7 - Integrando los conceptos en Excel.pdf", disk: "7 - Intengrando los conceptos en excell .pdf", size: 3342203 },
      { name: "Programa Modular - Entrenamiento básico en matemática.docx", disk: "Programa Modular_Entrenamiento básico en matemática.docx", size: 99051 }
    ]
  },
  {
    name: "MySQL",
    folder: "my sql",
    icon: "🗄️",
    accent: "#06b6d4",
    tag: "Base de Datos",
    files: [
      { name: "Unidad 1 - Creación de Tablas y Bases de Datos.pdf", disk: "Unidad 1 - Creación de Tablas y Bases de Datos.pdf", size: 1364554 },
      { name: "Unidad 2 - Relaciones entre tablas de MySQL.pdf", disk: "Unidad 2- Relaciones entre tablas de MYSQL.pdf", size: 1369786 },
      { name: "Unidad 3 - Manipulación de la Data MySQL.pdf", disk: "Unidad 3 - Manipulación de la Data MYSQL.pdf", size: 2482672 },
      { name: "Unidad 4 - Operaciones con bases de datos.pdf", disk: "Unidad 4 - Operaciones con bases de datos.pdf", size: 1033577 },
      { name: "Unidad 5 - Base de Datos de MySQL.pdf", disk: "Unidad 5 - Base de Datos de MYSQL.pdf", size: 379737 },
      { name: "Guía Metodológica.pdf", disk: "Guía Metodológica.pdf", size: 430776 },
      { name: "Glosario unidad 1.pdf", disk: "Glosario unidad 1.pdf", size: 228299 },
      { name: "Glosario unidad 2.pdf", disk: "Glosario unidad 2.pdf", size: 225655 },
      { name: "Glosario unidad 3.pdf", disk: "Glosario unidad 3.pdf", size: 208442 },
      { name: "Glosario unidad 4.pdf", disk: "Glosario unidad 4.pdf", size: 224138 },
      { name: "Glosario unidad 5.pdf", disk: "Glosario unidad 5.pdf", size: 197079 },
      { name: "Actividad.docx", disk: "Actividad.docx", size: 6649 },
      { name: "Consultas de Selección.mp4", disk: "Y2meta.app - Consultas de Seleccion .mp4", size: 13887336 },
      { name: "Crear claves Primarias, Foráneas y relación entre tablas.mp4", disk: "Y2meta.app - Crear claves Primarias, Foraneas y relacion entre tablas .mp4", size: 28530164 },
      { name: "Operaciones Con Bases de Datos.mp4", disk: "Y2meta.app - Operaciones Con Bases de Datos .mp4", size: 24471502 }
    ]
  },
  {
    name: "PhotoShop",
    folder: "PhotoShop",
    icon: "🎨",
    accent: "#2563eb",
    tag: "Diseño Gráfico",
    files: [
      { name: "Unidad 1 - Introducción a la Teoría del Color.pdf", disk: "Unidad 1_INTRODUCCIÓN A LA TEORÍA DEL COLOR.pdf", size: 2282241 },
      { name: "Unidad 2 - Herramientas Adobe Photoshop.pdf", disk: "Unidad 2- Herramientas adobe photoshop.pdf", size: 1839863 },
      { name: "Unidad 3 - Reglas y Cuadrículas de Photoshop.pdf", disk: "Unidad 3-Reglas y Cuadriculas de Photoshop.pdf", size: 1877528 },
      { name: "Unidad 4 - Utilización de Canales, Máscaras y Panel Trazos.pdf", disk: "Unidad 4 - Utilización de Canales, Máscaras y Panel Trazos.pdf", size: 1558894 },
      { name: "Unidad 5 - Utilización de Textos y Filtros.pdf", disk: "Unidad 5-Utilización de Textos y Filtros.pdf", size: 834739 },
      { name: "Glosario.pdf", disk: "Glosario.pdf", size: 270384 },
      { name: "Actividad de Aprendizaje 3.pdf", disk: "Actividad de Aprendizaje 3_.pdf", size: 181430 }
    ]
  },
  {
    name: "PowerPoint",
    folder: "PowerPoint",
    icon: "📽️",
    accent: "#f43f5e",
    tag: "Office",
    files: [
      { name: "Unidad 1 - Elementos Esenciales de MS PowerPoint.pdf", disk: "Unidad 1 - Elementos Esenciales de MS PowerPoint.pdf", size: 992038 },
      { name: "Unidad 2 - Características básicas de las presentaciones.pdf", disk: "Unidad 2 -Características básicas de las presentaciones.pdf", size: 2665350 },
      { name: "Unidad 3 - Trabajar con texto.pdf", disk: "Unidad 3 - Trabajar con texto.pdf", size: 918690 },
      { name: "Unidad 4 - Insertar una Tabla y Gráficos.pdf", disk: "Unidad 4 - Insertar una Tabla y Gráficos.pdf", size: 986064 },
      { name: "Unidad 5.pdf", disk: "Unidad_5.pdf", size: 1720658 },
      { name: "Unidad 6 - Trabajar con Animaciones, Videos y Sonido.pdf", disk: "Unidad 6 - Trabajar con Animaciones, Videos y Sonido.pdf", size: 1140333 },
      { name: "Glosario.pdf", disk: "Glosario.pdf", size: 503314 },
      { name: "Actividad de aprendizaje 4.pdf", disk: "Actividad de aprendizaje 4.pdf", size: 66889 },
      { name: "Actividad de aprendizaje 5.pdf", disk: "Actividad de aprendizaje 5.pdf", size: 57568 },
      { name: "Actividad de aprendizaje 6.pdf", disk: "Actividad de aprendizaje numero 6.pdf", size: 56465 },
      { name: "tareas p bacic.rtf", disk: "tareas p bacic.rtf", size: 9597 }
    ]
  },
  {
    name: "Python",
    folder: "py",
    icon: "🐍",
    accent: "#22c55e",
    tag: "Programación",
    files: [
      { name: "01 - Python para todos.pdf", disk: "01 - Python para todos.pdf", size: 1272911 }
    ]
  },
  {
    name: "Word",
    folder: "Word",
    icon: "📝",
    accent: "#2563eb",
    tag: "Ofimática",
    files: [
      { name: "MANUAL-DE-WORD-BASICO.pdf", disk: "MANUAL-DE-WORD-BASICO.pdf", size: 3920803 }
    ]
  },
  {
    name: "Libros de Referencia",
    folder: "Libros Referencia",
    icon: "📚",
    accent: "#8b5cf6",
    tag: "Lectura",
    children: [
      {
        name: "CLÁSICOS",
        folder: "CLÁSICOS",
        icon: "📁",
        files: [
          { name: "A", type: "folder", disk: "A", size: 0, note: "5 archivos" },
          { name: "B", type: "folder", disk: "B", size: 0, note: "3 archivos" },
          { name: "C", type: "folder", disk: "C", size: 0, note: "7 archivos" },
          { name: "CH", type: "folder", disk: "CH", size: 0, note: "1 archivos" },
          { name: "D", type: "folder", disk: "D", size: 0, note: "10 archivos" },
          { name: "E", type: "folder", disk: "E", size: 0, note: "2 archivos" },
          { name: "G", type: "folder", disk: "G", size: 0, note: "5 archivos" },
          { name: "H", type: "folder", disk: "H", size: 0, note: "3 archivos" },
          { name: "I", type: "folder", disk: "I", size: 0, note: "1 archivos" },
          { name: "J", type: "folder", disk: "J", size: 0, note: "4 archivos" },
          { name: "L", type: "folder", disk: "L", size: 0, note: "4 archivos" },
          { name: "M", type: "folder", disk: "M", size: 0, note: "2 archivos" },
          { name: "N", type: "folder", disk: "N", size: 0, note: "2 archivos" },
          { name: "P", type: "folder", disk: "P", size: 0, note: "5 archivos" },
          { name: "R", type: "folder", disk: "R", size: 0, note: "3 archivos" },
          { name: "S", type: "folder", disk: "S", size: 0, note: "3 archivos" },
          { name: "T", type: "folder", disk: "T", size: 0, note: "3 archivos" },
          { name: "U", type: "folder", disk: "U", size: 0, note: "4 archivos" },
          { name: "V", type: "folder", disk: "V", size: 0, note: "4 archivos" },
          { name: "Z", type: "folder", disk: "Z", size: 0, note: "2 archivos" }
        ]
      },
      {
        name: "Global Digital Library",
        folder: "Global Digital Library",
        icon: "📁",
        files: [
          { name: "Demasiados plátanos.epub", disk: "Demasiados plátanos.epub", size: 1788627 },
          { name: "Dentro de la World Wide Web.epub", disk: "Dentro de la World Wide Web.epub", size: 884216 },
          { name: "El bate perdido.epub", disk: "El bate perdido.epub", size: 1121234 },
          { name: "El cuervo generoso.epub", disk: "El cuervo generoso.epub", size: 761884 },
          { name: "El niño y el tambor.epub", disk: "El niño y el tambor.epub", size: 1821109 },
          { name: "El Sr. Anand tiene una aventura.epub", disk: "El Sr. Anand tiene una aventura.epub", size: 478279 },
          { name: "Hormigas ocupadas.epub", disk: "Hormigas ocupadas.epub", size: 558748 },
          { name: "La hora del baño para Chunnu y Munnu.epub", disk: "La hora del baño para Chunnu y Munnu.epub", size: 484856 },
          { name: "Mi mejor amiga.epub", disk: "Mi mejor amiga.epub", size: 908720 },
          { name: "Pequeños pintores.epub", disk: "Pequeños pintores.epub", size: 1818661 },
          { name: "Pishi atrapado en una tormenta.epub", disk: "Pishi atrapado en una tormenta.epub", size: 844397 },
          { name: "Ratón en la casa.epub", disk: "Ratón en la casa.epub", size: 543407 },
          { name: "Sringeri Srinivas aprende a reír.epub", disk: "Sringeri Srinivas aprende a reír.epub", size: 1873266 },
          { name: "Volando alto.epub", disk: "Volando alto.epub", size: 1075137 },
          { name: "Yendo a comprar un libro.epub", disk: "Yendo a comprar un libro.epub", size: 1162195 },
          { name: "¡El cepillado no es divertido!.epub", disk: "¡El cepillado no es divertido!.epub", size: 745039 },
          { name: "¡INMERSIÓN!.epub", disk: "¡INMERSIÓN!.epub", size: 2229741 },
          { name: "¡Puedo escalar!.epub", disk: "¡Puedo escalar!.epub", size: 524324 },
          { name: "«¡Mi pez!» «No, mi pez!».epub", disk: "«¡Mi pez!» «No, mi pez!».epub", size: 1453278 }
        ]
      },
      {
        name: "PERCY JACKSON´S",
        folder: "PERCY JACKSON´S",
        icon: "📁",
        files: [
          { name: "1- Los dioses del Olimpo 1. El Ladron Del Rayo.pdf", disk: "1- Los dioses del Olimpo 1. El Ladron Del Rayo.pdf", size: 1552088 },
          { name: "1- Los dioses del Olimpo 2. El Mar De Los Monstros.pdf", disk: "1- Los dioses del Olimpo 2. El Mar De Los Monstros.pdf", size: 786753 },
          { name: "1- Los dioses del Olimpo 3. La Maldicion del Titan.pdf", disk: "1- Los dioses del Olimpo 3. La Maldicion del Titan.pdf", size: 1386789 },
          { name: "1- Los dioses del Olimpo 4. La Batalla Del Laberinto.pdf", disk: "1- Los dioses del Olimpo 4. La Batalla Del Laberinto.pdf", size: 1665668 },
          { name: "1- Los dioses del Olimpo 5. El Ultimo Heroe Del Olimpo.pdf", disk: "1- Los dioses del Olimpo 5. El Ultimo Heroe Del Olimpo.pdf", size: 1714570 },
          { name: "2- Los Heróes del Olimpo - 4) La casa de Hades .pdf", disk: "2- Los Heróes del Olimpo - 4) La casa de Hades .pdf", size: 2539505 },
          { name: "2- Los Héroes del Olimpo - 1) El heroe perdido.pdf", disk: "2- Los Héroes del Olimpo - 1) El heroe perdido.pdf", size: 1663473 },
          { name: "2- Los Héroes del Olimpo - 2) El Hijo de Neptuno.pdf", disk: "2- Los Héroes del Olimpo - 2) El Hijo de Neptuno.pdf", size: 1806355 },
          { name: "2- Los Héroes del Olimpo - 3) La marca de atenea.pdf", disk: "2- Los Héroes del Olimpo - 3) La marca de atenea.pdf", size: 2426026 },
          { name: "2- Los Héroes Del Olimpo - 5) La Sangre Del Olimpo.pdf", disk: "2- Los Héroes Del Olimpo - 5) La Sangre Del Olimpo.pdf", size: 2891287 },
          { name: "3.- Las crónicas de Kane 1 - La Piramide Roja - Rick Riordan.pdf", disk: "3.- Las crónicas de Kane 1 - La Piramide Roja - Rick Riordan.pdf", size: 1797524 },
          { name: "3.- Las crónicas de Kane 2 - El Trono de Fuego - Rick Riordan.pdf", disk: "3.- Las crónicas de Kane 2 - El Trono de Fuego - Rick Riordan.pdf", size: 1922957 },
          { name: "3.- Las crónicas de Kane 3 - La Sombra de la Serpiente - Rick Riordan.pdf", disk: "3.- Las crónicas de Kane 3 - La Sombra de la Serpiente - Rick Riordan.pdf", size: 1449497 },
          { name: "4- Las crónicas de Magnus Chase 1.  La Espada del Tiempo.pdf", disk: "4- Las crónicas de Magnus Chase 1.  La Espada del Tiempo.pdf", size: 1792454 },
          { name: "4- Las crónicas de Magnus Chase 2. El Martillo de Thor.pdf", disk: "4- Las crónicas de Magnus Chase 2. El Martillo de Thor.pdf", size: 3038757 },
          { name: "4- Las crónicas de Magnus Chase 3. El Barco de la Muerte.pdf", disk: "4- Las crónicas de Magnus Chase 3. El Barco de la Muerte.pdf", size: 2575122 },
          { name: "4- Las crónicas de Magnus Chase 4. Heroes Nordicos.pdf", disk: "4- Las crónicas de Magnus Chase 4. Heroes Nordicos.pdf", size: 1727946 },
          { name: "5- Las Pruebas de Apolo 1. El Oraculo Oculto.pdf", disk: "5- Las Pruebas de Apolo 1. El Oraculo Oculto.pdf", size: 4676716 },
          { name: "5- Las Pruebas de Apolo 2. La Profecía Oscura.pdf", disk: "5- Las Pruebas de Apolo 2. La Profecía Oscura.pdf", size: 2760512 },
          { name: "5- Las Pruebas de Apolo 3. Laberinto en Llamas.pdf", disk: "5- Las Pruebas de Apolo 3. Laberinto en Llamas.pdf", size: 2434848 },
          { name: "6- Las aventuras de Percy y los Kane 1. El Hijo de Sobek.pdf", disk: "6- Las aventuras de Percy y los Kane 1. El Hijo de Sobek.pdf", size: 441333 },
          { name: "6- Las aventuras de Percy y los Kane 2. El baculo de serapis.pdf", disk: "6- Las aventuras de Percy y los Kane 2. El baculo de serapis.pdf", size: 710063 },
          { name: "6- Las aventuras de Percy y los Kane 3. La Corona de Ptolomeo.pdf", disk: "6- Las aventuras de Percy y los Kane 3. La Corona de Ptolomeo.pdf", size: 2225088 },
          { name: "Extras 1. Los expedientes del semidios.pdf", disk: "Extras 1. Los expedientes del semidios.pdf", size: 1348248 },
          { name: "Extras 2. Semidioses y monstruos.pdf", disk: "Extras 2. Semidioses y monstruos.pdf", size: 12479145 },
          { name: "Extras 4. Diarios Semidios.pdf", disk: "Extras 4. Diarios Semidios.pdf", size: 516483 },
          { name: "Extras 5. Dioses Griegos.pdf", disk: "Extras 5. Dioses Griegos.pdf", size: 6006430 },
          { name: "Extras 7. La cantante de Apolo.pdf", disk: "Extras 7. La cantante de Apolo.pdf", size: 191308 }
        ]
      },
      {
        name: "REFERENCIA",
        folder: "REFERENCIA",
        icon: "📁",
        files: [
          { name: "Atlas", type: "folder", disk: "Atlas", size: 0, note: "2 archivos" },
          { name: "Biografías", type: "folder", disk: "Biografías", size: 0, note: "2 archivos" },
          { name: "Diccionarios", type: "folder", disk: "Diccionarios", size: 0, note: "2 archivos" },
          { name: "Enciclopedias", type: "folder", disk: "Enciclopedias", size: 0, note: "2 archivos" },
          { name: "Manuales", type: "folder", disk: "Manuales", size: 0, note: "17 archivos" }
        ]
      }
    ]
  },
  {
    name: "Segundo Grado",
    folder: "Segundo Grado",
    icon: "👦",
    accent: "#ec4899",
    tag: "Educación Básica",
    files: [
      { name: "Cuaderno de actividades segundo grado volumen 1_20122018.pdf", disk: "Cuaderno de actividades segundo grado volumen 1_20122018.pdf", size: 78351047 },
      { name: "Guía del docente, 2do. grado, vol. 1.pdf", disk: "Guía del docente, 2do. grado, vol. 1.pdf", size: 39860043 }
    ]
  },
  {
    name: "Tercer Grado",
    folder: "Tercer Grado",
    icon: "👦",
    accent: "#06b6d4",
    tag: "Educación Básica",
    files: [
      { name: "Cuaderno de actividades tercer grado volumen 1.pdf", disk: "Cuaderno de actividades tercer grado volumen 1.pdf", size: 49781684 },
      { name: "Guía 3er Grado completo v4 21 Dic.pdf", disk: "Guía 3er Grado completo v4 21 Dic.pdf", size: 28833461 }
    ]
  },
  {
    name: "Documentos",
    folder: "Documentos",
    icon: "📄",
    accent: "#64748b",
    tag: "Varios",
    files: [
      { name: "PROPUESTA CURRICULAR 1 a 6.docx", disk: "PROPUESTA CURRICULAR 1 a 6.docx", size: 26356 },
      { name: "PROPUESTA CURRICULAR 7 8 9.docx", disk: "PROPUESTA CURRICULAR 7 8 9.docx", size: 28490 }
    ]
  }
];

// ── Utility Functions ──
function formatSize(bytes) {
  if (bytes === 0) return "—";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / Math.pow(1024, i)).toFixed(1) + " " + units[i];
}

function getFileExtension(filename) {
  const parts = filename.split(".");
  return parts.length > 1 ? parts.pop().toLowerCase() : "";
}

function getFileIcon(filename) {
  const ext = getFileExtension(filename);
  const icons = {
    pdf: "📄",
    xlsx: "📊",
    xls: "📊",
    docx: "📝",
    doc: "📝",
    mp4: "🎬",
    rtf: "📋",
    db: "💾",
    pptx: "📽️",
    ppt: "📽️"
  };
  return icons[ext] || "📁";
}

function getFileTypeLabel(filename) {
  const ext = getFileExtension(filename);
  const labels = {
    pdf: "Documento PDF",
    xlsx: "Hoja de cálculo Excel",
    xls: "Hoja de cálculo Excel",
    docx: "Documento Word",
    doc: "Documento Word",
    mp4: "Video MP4",
    rtf: "Texto enriquecido",
    db: "Base de datos",
    pptx: "Presentación PowerPoint",
    ppt: "Presentación PowerPoint"
  };
  return labels[ext] || "Archivo";
}

function getTypeClass(filename) {
  const ext = getFileExtension(filename);
  if (["pdf"].includes(ext)) return "pdf";
  if (["xlsx", "xls"].includes(ext)) return "xlsx";
  if (["docx", "doc"].includes(ext)) return "docx";
  if (["mp4"].includes(ext)) return "mp4";
  if (["rtf"].includes(ext)) return "rtf";
  if (["db"].includes(ext)) return "db";
  return "other";
}

function getTotalFiles() {
  let count = 0;
  library.forEach(cat => {
    count += cat.files ? cat.files.length : 0;
    if (cat.children) {
      cat.children.forEach(child => {
        count += child.files ? child.files.length : 0;
      });
    }
  });
  return count;
}

function getTotalSize() {
  let total = 0;
  library.forEach(cat => {
    if (cat.files) cat.files.forEach(f => total += f.size || 0);
    if (cat.children) {
      cat.children.forEach(child => {
        if (child.files) child.files.forEach(f => total += f.size || 0);
      });
    }
  });
  return formatSize(total);
}

// ── Build file:// URL from folder path + disk filename ──
function buildFileUrl(folderParts, diskName) {
  // folderParts is an array like ["Big data"] or ["Excel Dinamico", "Alumno", "Gestión de Datos con Excel"]

  // Normalize BASE_PATH
  let path = BASE_PATH.trim();

  // Convert standard Windows paths to file:/// URLs
  if (path.match(/^[a-zA-Z]:\\/)) {
    path = "file:///" + path.replace(/\\/g, "/");
  } else if (path.startsWith("/")) {
    // For Android/Linux paths like /storage/emulated/0
    path = "file://" + path;
  }

  // Ensure trailing slash
  if (!path.endsWith("/")) {
    path += "/";
  }

  for (const part of folderParts) {
    path += encodeURIComponent(part) + "/";
  }
  path += encodeURIComponent(diskName);
  return path;
}

// ── Open a file using its path ──
function openFile(url) {
  window.open(url, "_blank");
}

// ── DOM Elements ──
const viewContainer = document.getElementById("viewContainer");
const searchInput = document.getElementById("searchInput");
const breadcrumb = document.getElementById("breadcrumb");
const statCategories = document.getElementById("statCategories");
const statFiles = document.getElementById("statFiles");
const statSize = document.getElementById("statSize");

// ── State ──
let currentView = "categories";
let currentCategory = null;
let currentChild = null;

// ── Initialize ──
function init() {
  statCategories.textContent = library.length;
  statFiles.textContent = getTotalFiles();
  statSize.textContent = getTotalSize();
  renderCategories();
  searchInput.addEventListener("input", handleSearch);
}

// ── Render Category Grid ──
function renderCategories() {
  currentView = "categories";
  currentCategory = null;
  currentChild = null;
  searchInput.value = "";

  breadcrumb.innerHTML = `
    <span class="breadcrumb-current">📚 Biblioteca</span>
  `;

  let html = '<div class="category-grid">';

  library.forEach((cat, index) => {
    const fileCount = cat.files ? cat.files.length : 0;
    const childCount = cat.children ? cat.children.length : 0;
    const totalItems = fileCount + childCount;
    const label = totalItems === 1 ? "archivo" : "archivos";

    html += `
      <div class="category-card" style="--card-accent: ${cat.accent}" onclick="openCategory(${index})">
        <span class="card-icon">${cat.icon}</span>
        <h3 class="card-title">${cat.name}</h3>
        <div class="card-meta">
          <span class="card-count">📁 ${totalItems} ${label}</span>
          <span class="card-badge">${cat.tag}</span>
        </div>
      </div>
    `;
  });

  html += "</div>";
  viewContainer.innerHTML = html;
}

// ── Render a single file item ──
function renderFileItem(file, folderParts, clickable) {
  if (file.type === "folder") {
    // It's a subfolder reference, not directly clickable to open
    const folderUrl = buildFileUrl(folderParts, file.disk);
    return `
      <a href="${folderUrl}" target="_blank" class="file-item subfolder-item file-link" title="Abrir carpeta: ${file.name}">
        <div class="file-icon folder">📁</div>
        <div class="file-info">
          <div class="file-name">${file.name}</div>
          <div class="file-type-label">${file.note || "Carpeta"}</div>
        </div>
        <span class="open-hint">Abrir ↗</span>
        <span class="file-type-tag other">Carpeta</span>
      </a>
    `;
  }

  const typeClass = getTypeClass(file.disk || file.name);
  const ext = getFileExtension(file.disk || file.name);
  const fileUrl = buildFileUrl(folderParts, file.disk || file.name);

  return `
    <a href="${fileUrl}" target="_blank" class="file-item file-link" title="Abrir: ${file.name}">
      <div class="file-icon ${typeClass}">${getFileIcon(file.disk || file.name)}</div>
      <div class="file-info">
        <div class="file-name">${file.name}</div>
        <div class="file-type-label">${getFileTypeLabel(file.disk || file.name)}</div>
      </div>
      <span class="open-hint">Abrir ↗</span>
      <span class="file-size">${formatSize(file.size)}</span>
      <span class="file-type-tag ${typeClass}">${ext || "—"}</span>
    </a>
  `;
}

// ── Open Category ──
function openCategory(index) {
  currentView = "files";
  currentCategory = index;
  currentChild = null;
  const cat = library[index];

  breadcrumb.innerHTML = `
    <span class="breadcrumb-item" onclick="renderCategories()">📚 Biblioteca</span>
    <span class="breadcrumb-separator">›</span>
    <span class="breadcrumb-current">${cat.icon} ${cat.name}</span>
  `;

  let html = '<div class="file-list-view">';
  html += `
    <div class="file-list-header">
      <button class="back-button" onclick="renderCategories()">← Volver</button>
      <span class="file-count-badge">📄 ${(cat.files ? cat.files.length : 0) + (cat.children ? cat.children.length : 0)} elementos</span>
    </div>
    <h2 class="file-list-title">
      <span class="title-icon">${cat.icon}</span>
      ${cat.name}
    </h2>
  `;

  html += '<div class="file-list">';

  // Render child folders first (navigate within the app)
  if (cat.children) {
    cat.children.forEach((child, childIdx) => {
      html += `
        <div class="file-item subfolder-item" onclick="openChild(${index}, ${childIdx})" style="cursor:pointer">
          <div class="file-icon folder">📁</div>
          <div class="file-info">
            <div class="file-name">${child.icon} ${child.name}</div>
            <div class="file-type-label">Carpeta</div>
          </div>
          <span class="open-hint">Explorar →</span>
          <span class="file-type-tag other">Carpeta</span>
        </div>
      `;
    });
  }

  // Render files (clickable to open)
  if (cat.files) {
    cat.files.forEach(file => {
      html += renderFileItem(file, [cat.folder], true);
    });
  }

  html += "</div></div>";
  viewContainer.innerHTML = html;
}

// ── Open Child Folder ──
function openChild(catIndex, childIndex) {
  currentView = "files";
  currentCategory = catIndex;
  currentChild = childIndex;
  const cat = library[catIndex];
  const child = cat.children[childIndex];

  breadcrumb.innerHTML = `
    <span class="breadcrumb-item" onclick="renderCategories()">📚 Biblioteca</span>
    <span class="breadcrumb-separator">›</span>
    <span class="breadcrumb-item" onclick="openCategory(${catIndex})">${cat.icon} ${cat.name}</span>
    <span class="breadcrumb-separator">›</span>
    <span class="breadcrumb-current">${child.icon} ${child.name}</span>
  `;

  let html = '<div class="file-list-view">';
  html += `
    <div class="file-list-header">
      <button class="back-button" onclick="openCategory(${catIndex})">← Volver</button>
      <span class="file-count-badge">📄 ${child.files ? child.files.length : 0} elementos</span>
    </div>
    <h2 class="file-list-title">
      <span class="title-icon">${child.icon}</span>
      ${child.name}
    </h2>
  `;

  html += '<div class="file-list">';

  if (child.files) {
    child.files.forEach(file => {
      html += renderFileItem(file, [cat.folder, child.folder], true);
    });
  }

  html += "</div></div>";
  viewContainer.innerHTML = html;
}

// ── Settings Modal Logic ──
const settingsBtn = document.getElementById("settingsBtn");
const settingsModal = document.getElementById("settingsModal");
const btnCancelSettings = document.getElementById("btnCancelSettings");
const btnSaveSettings = document.getElementById("btnSaveSettings");
const directoryInput = document.getElementById("directoryInput");

function openSettings() {
  const currentPath = localStorage.getItem("biblioteca_base_path") || BASE_PATH;
  // Clean up 'file:///' prefix for display if it maps to a standard Windows path
  let displayPath = decodeURI(currentPath);
  if (displayPath.startsWith("file:///")) {
    displayPath = displayPath.replace("file:///", "").replace(/\//g, "\\");
  } else if (displayPath.startsWith("file://")) {
    displayPath = displayPath.replace("file://", "");
  }

  directoryInput.value = displayPath;
  settingsModal.style.display = "flex";
}

function closeSettings() {
  settingsModal.style.display = "none";
}

function saveSettings() {
  const newPath = directoryInput.value.trim();
  if (newPath) {
    localStorage.setItem("biblioteca_base_path", newPath);
    // Update local variable
    BASE_PATH = newPath;
    closeSettings();
    // Reload page to apply changes everywhere cleanly
    window.location.reload();
  }
}

settingsBtn.addEventListener("click", openSettings);
btnCancelSettings.addEventListener("click", closeSettings);
btnSaveSettings.addEventListener("click", saveSettings);
settingsModal.addEventListener("click", (e) => {
  if (e.target === settingsModal) {
    closeSettings();
  }
});

// ── Search ──
function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();

  if (query.length === 0) {
    renderCategories();
    return;
  }

  currentView = "search";

  breadcrumb.innerHTML = `
    <span class="breadcrumb-item" onclick="renderCategories()">📚 Biblioteca</span>
    <span class="breadcrumb-separator">›</span>
    <span class="breadcrumb-current">🔍 Búsqueda</span>
  `;

  // Search categories
  const matchedCategories = library.filter(cat =>
    cat.name.toLowerCase().includes(query) ||
    (cat.tag && cat.tag.toLowerCase().includes(query))
  );

  // Search files
  const matchedFiles = [];
  library.forEach((cat, catIdx) => {
    if (cat.files) {
      cat.files.forEach(file => {
        if (file.name.toLowerCase().includes(query)) {
          matchedFiles.push({ ...file, category: cat.name, categoryIcon: cat.icon, categoryIdx: catIdx, accent: cat.accent, folderParts: [cat.folder] });
        }
      });
    }
    if (cat.children) {
      cat.children.forEach((child, childIdx) => {
        if (child.files) {
          child.files.forEach(file => {
            if (file.name.toLowerCase().includes(query)) {
              matchedFiles.push({ ...file, category: `${cat.name} › ${child.name}`, categoryIcon: cat.icon, categoryIdx: catIdx, accent: cat.accent, folderParts: [cat.folder, child.folder] });
            }
          });
        }
      });
    }
  });

  const totalResults = matchedCategories.length + matchedFiles.length;

  let html = "";

  if (totalResults === 0) {
    html = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>No se encontraron resultados</h3>
        <p>Intenta con otro término de búsqueda</p>
      </div>
    `;
  } else {
    html += `<div class="search-results-header">Se encontraron <strong>${totalResults}</strong> resultado${totalResults !== 1 ? "s" : ""} para "<strong>${escapeHtml(query)}</strong>"</div>`;

    // Show matched categories
    if (matchedCategories.length > 0) {
      html += '<div class="category-grid">';
      matchedCategories.forEach(cat => {
        const index = library.indexOf(cat);
        const fileCount = (cat.files ? cat.files.length : 0) + (cat.children ? cat.children.length : 0);
        html += `
          <div class="category-card" style="--card-accent: ${cat.accent}" onclick="openCategory(${index})">
            <span class="card-icon">${cat.icon}</span>
            <h3 class="card-title">${cat.name}</h3>
            <div class="card-meta">
              <span class="card-count">📁 ${fileCount} archivos</span>
              <span class="card-badge">${cat.tag || ""}</span>
            </div>
          </div>
        `;
      });
      html += "</div>";
    }

    // Show matched files (clickable to open the file directly)
    if (matchedFiles.length > 0) {
      html += '<div class="file-list" style="margin-top: 20px;">';
      matchedFiles.forEach(file => {
        const typeClass = getTypeClass(file.disk || file.name);
        const ext = getFileExtension(file.disk || file.name);
        const fileUrl = buildFileUrl(file.folderParts, file.disk || file.name);

        html += `
          <a href="${fileUrl}" target="_blank" class="file-item file-link" title="Abrir: ${file.name}">
            <div class="file-icon ${typeClass}">${getFileIcon(file.disk || file.name)}</div>
            <div class="file-info">
              <div class="file-name">${file.name}</div>
              <div class="file-type-label">
                <span class="search-category-label">${file.categoryIcon || ""} ${file.category}</span> · ${getFileTypeLabel(file.disk || file.name)}
              </div>
            </div>
            <span class="open-hint">Abrir ↗</span>
            <span class="file-size">${formatSize(file.size)}</span>
            <span class="file-type-tag ${typeClass}">${ext || "—"}</span>
          </a>
        `;
      });
      html += "</div>";
    }
  }

  viewContainer.innerHTML = html;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ── Keyboard shortcut: Escape to go back ──
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    // Also close settings if open
    if (settingsModal.style.display === "flex") {
      closeSettings();
      return;
    }
    if (currentView === "search") {
      searchInput.value = "";
      renderCategories();
      searchInput.blur();
    } else if (currentView === "files" && currentChild !== null) {
      openCategory(currentCategory);
    } else if (currentView === "files") {
      renderCategories();
    }
  }
  // Ctrl+K or / to focus search
  if ((e.key === "/" && !e.ctrlKey) || (e.key === "k" && (e.ctrlKey || e.metaKey))) {
    // Only focus if settings modal is not open
    if (settingsModal.style.display !== "flex") {
      e.preventDefault();
      searchInput.focus();
    }
  }
});

// ── Start ──
document.addEventListener("DOMContentLoaded", init);

