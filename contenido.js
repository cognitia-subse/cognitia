/* =====================================================================
   CONTENIDO DE LA WEB DE COGNITIA
   Para cambiar textos, links o sumar entradas, editá solo este archivo.
   Cada elemento entre { } es una ficha: copiá una y completala.
   ===================================================================== */

const CONTENIDO = {

  /* ---------- INICIO ---------- */
  inicio: {
    bajada: "Una iniciativa para fortalecer el criterio y el pensamiento crítico de los equipos, con la IA como complemento que potencia su trabajo.",
    manifiestoBreve: [
      { titulo: "La IA es comodísima.", texto: "Lo que llevaba una hora ahora son tres minutos. Nos saca el bloqueo de la hoja en blanco y nos alivia la carga mental." },
      { titulo: "El cerebro ahorra energía.", texto: "Si algo ya lo resuelve otro, deja de esforzarse. A las 24 horas recordaba lo escrito el 46% de quienes trabajaron sin ayuda y el 17% de quienes usaron ChatGPT (MIT Media Lab, 2025)." },
      { titulo: "En los equipos se nota.", texto: "Todos le piden lo mismo a la misma IA y terminan con ideas parecidas. Aceptamos respuestas prolijas pero genéricas y perdemos voz propia." },
      { titulo: "Nuestra propuesta: fricción a propósito.", texto: "Seguir usando IA y crear espacios donde haya que pensar sin ella, para después dirigirla con criterio, sensibilidad y contexto." }
    ],
    hallazgosBajada: "Primeras pistas de una etapa exploratoria: experimentos con grupos acotados y un relevamiento sobre el uso de IA en la Subse.",
    hallazgos: [
      { dato: "27 de 27", texto: "Todas las personas que respondieron la encuesta usan IA en su trabajo, y el 59% la usa seguido.", origen: "Encuesta de diagnóstico, septiembre 2026", destino: "#laboratorio" },
      { dato: "19 de 27", texto: "La usan para resumir información y para buscar ideas. Resumir es, además, lo que más cuesta hacer sin ella.", origen: "Encuesta de diagnóstico, septiembre 2026", destino: "#laboratorio" },
      { dato: "37 personas", texto: "Participaron de la charla \"IA sin humo\" y de una actividad para revisar con criterio propio lo que devuelve la IA.", origen: "Comunidad de Práctica, noviembre 2026", destino: "#charla-ia-sin-humo" }
    ],
    recorrido: [
      { fecha: "Mayo 2026", texto: "Arranca AI+Equipo y entrevistamos a cerca de 100 personas de la Subse sobre la llegada de la IA." },
      { fecha: "Junio 2026", texto: "En la Ideatón, unas 45 personas convierten esos desafíos en cuatro proyectos. Uno es CognitIA." },
      { fecha: "Julio 2026", texto: "Experimento #1: El valor de las ideas." },
      { fecha: "16 sep 2026", texto: "Encuesta de diagnóstico: responden 27 personas." },
      { fecha: "Octubre 2026", texto: "En el Demo Day #3 presentamos las tres líneas de trabajo." },
      { fecha: "18 nov 2026", texto: "Charla \"IA sin humo\" con Agustina Armental, de Banco Santander Argentina, y actividad práctica." }
    ]
  },

  lineas: [
    { id: "laboratorio",  nombre: "Laboratorio",  color: "verde",    texto: "Talleres, charlas y experimentos para ejercitar el pensamiento crítico frente a la IA." },
    { id: "observatorio", nombre: "Observatorio", color: "rosa",     texto: "Diagnóstico y acompañamiento a equipos para ver qué delegan en la IA y qué riesgos aparecen." },
    { id: "recursos",     nombre: "Recursos",     color: "amarillo", texto: "Lecturas, videos, prompts y herramientas para seguir pensando con criterio propio." }
  ],

  /* ---------- EQUIPO ---------- */
  equipo: [
    { nombre: "Adriana Bolívar",       area: "Unidad de Activos Digitales", imagen: "adri.png" },
    { nombre: "Victoria Bertolez",     area: "Recursos Humanos",            imagen: "vicky.png" },
    { nombre: "Daniela Almirón",       area: "Creatividad y Diseño",        imagen: "dani.png" },
    { nombre: "Juan Ignacio Pereyra",  area: "Unidad de Activos Digitales", imagen: "juani.png" }
  ],
  colaboradores: [
    { nombre: "Agus", imagen: "agus.png" },
    { nombre: "Juli", imagen: "juli.png" },
    { nombre: "Maxi", imagen: "maxi.png" },
    { nombre: "Nel",  imagen: "nel.png" },
    { nombre: "Bada", imagen: "bada.png" }
  ],

  /* ---------- LABORATORIO ---------- */
  laboratorio: {
    bajada: "Encuentros, experimentos y charlas para ejercitar las habilidades que hacen falta para trabajar con IA sin perder el criterio propio.",
    formatos: [
      { nombre: "Experimentos", texto: "Probamos con un grupo una consigna real, con y sin IA, y comparamos resultados." },
      { nombre: "Talleres",     texto: "Actividades prácticas para un equipo, a partir de tareas de su día a día." },
      { nombre: "Charlas",      texto: "Encuentros con especialistas para pensar la IA con otras miradas." }
    ],
    // Bitácora: de la más reciente a la más antigua
    bitacora: [
      { titulo: "Charla \"IA sin humo\"", fecha: "18 de noviembre de 2026",
        texto: "Agustina Armental, de Banco Santander Argentina, compartió cómo encaran la adopción de IA en el banco. Después, 37 personas pasaron a la práctica.",
        imagen: "charla-2.jpg", link: "#charla-ia-sin-humo", textoLink: "Leé la crónica" },
      { titulo: "Encuesta de diagnóstico", fecha: "16 de septiembre de 2026",
        texto: "Relevamos cómo usa la IA la gente de la Subse: para qué, con qué frecuencia y qué tareas cuesta hacer sin ella. Respondieron 27 personas de todos los perfiles.",
        hallazgo: "Todas usan IA en su trabajo. Resumir información y buscar ideas son los usos más extendidos (19 de 27), y resumir es lo que más cuesta hacer sin ayuda. Ese hallazgo fue el punto de partida de la actividad de la charla \"IA sin humo\".",
        link: "https://claude.ai/artifact/WnsPUSrwJR45iLK4tGWzv3", textoLink: "Ver los resultados completos" },
      { titulo: "Experimento #1: El valor de las ideas", fecha: "Julio 2026",
        texto: "Trabajamos en grupo una consigna real y después la contrastamos con tres versiones de prompt a una IA, con distinto nivel de contexto.",
        hallazgo: "La combinación entre el aporte del grupo y una IA con contexto fue más potente que cualquiera de los dos por separado." }
    ]
  },

  /* ---------- ARTÍCULO DE LA CHARLA ---------- */
  charla: {
    titulo: "IA sin humo: criterio propio después del prompt",
    fecha: "18 de noviembre de 2026",
    lugar: "Sede de Gobierno, Comunidad de Práctica de AI+Equipo",
    parrafos: [
      "Agustina Armental, de Banco Santander Argentina, compartió cómo encaran la adopción de IA en una organización grande. Su idea central: la adopción de verdad empieza después del prompt, cuando hay que decidir qué hacer con lo que la IA devuelve. Para eso propuso preguntas concretas que cualquier persona puede hacerse antes de dar por bueno un resultado.",
      "Después de la charla, 37 personas pasaron a la práctica con la actividad \"Cuando lo veo, ya sé que lo hizo Claude :(\". En equipos, primero le pidieron a la IA una pieza casi sin indicaciones y un jurado la evaluó en tres categorías: muy humano, puede tener más humanidad o exceso de IA. Después la rehicieron usando las preguntas de la charla y referencias analógicas, como revistas y tarjetas.",
      "La actividad nació de nuestra encuesta: resumir y buscar ideas son las tareas que más delegamos en la IA, así que fuimos a trabajar justo ahí."
    ],
    fotos: [
      { src: "charla-3.jpg", alt: "La sala llena durante la charla \"IA sin humo\"" },
      { src: "charla-2.jpg", alt: "Agustina Armental presenta la charla frente al público" },
      { src: "charla-1.jpg", alt: "Agustina Armental con el micrófono frente a la pantalla de la charla" },
      { src: "charla-4.jpg", alt: "Presentación de la actividad de CognitIA en la pantalla" },
      { src: "charla-5.jpg", alt: "El jurado con los carteles Puede tener más humanidad, Exceso de IA y Muy humano" },
      { src: "charla-6.jpg", alt: "Apertura del encuentro frente a la pantalla de la charla" }
    ],
    kit: "https://drive.google.com/drive/folders/1m4G3MRIZXm9lVQ5iLJgVuqCQU_jzVhFx"
  },

  /* ---------- OBSERVATORIO ---------- */
  observatorio: {
    bajada: "Acompañamos a los equipos de la Subse a mirar cómo usan la IA: qué le delegan, qué riesgos aparecen y qué capacidades conviene reforzar.",
    analizamos: [
      { nombre: "Procesos", texto: "Qué tareas tienen potencial para automatizarse y cuáles necesitan el criterio de las personas." },
      { nombre: "Qué delegar y qué no", texto: "Cómo usar la IA donde suma, sin gastar recursos ni tiempo donde no hace falta." },
      { nombre: "Riesgos y sesgos", texto: "Dependencia cognitiva, confianza excesiva en respuestas que parecen correctas, pérdida de contexto y voces que empiezan a sonar todas iguales." },
      { nombre: "Marcos normativos", texto: "Propiedad de lo que se produce, seguridad y qué información es seguro compartir con la IA." }
    ],
    pasos: [
      "El equipo completa el autodiagnóstico.",
      "Tenemos una primera conversación para entender su trabajo.",
      "Relevamos cómo usan la IA en el proceso que eligieron.",
      "Compartimos una devolución con hallazgos y recomendaciones."
    ]
  },

  /* ---------- RECURSOS ---------- */
  recursos: {
    bajada: "Lecturas, videos y materiales que nos ayudan a pensar el uso de la IA con criterio propio.",
    prompt: {
      titulo: "¿Usás la IA o la IA te usa a vos?",
      bajada: "Copiá este prompt, pegalo en el asistente de IA que más uses y mirá qué te devuelve sobre tu forma de usarlo.",
      texto: `Antes de responder, decime si tenés:

(A) historial completo y buscable de nuestros chats,
(B) solo memoria parcial/fragmentada (datos sueltos guardados),
o (C) ningún registro.
Si es C, decilo y no sigas — no inventes nada.

Si es A o B, evaluá internamente (sin mostrarme el desglose todavía)
estas 5 variables, puntuadas 1-5, usando solo evidencia real que puedas sostener
con un ejemplo concreto (si no tenés evidencia para alguna, no la puntúes):

Resolución propia — ¿podría haber resuelto esto por mi cuenta más rápido?
Especificidad — ¿mis pedidos son vagos o concretos?
Uso del resultado — ¿uso la respuesta tal cual, la edito, o la descarto?
Sobredelegación — ¿delegué alguna decisión que era mía?
Idas y vueltas — ¿hay temas que me llevaron muchos prompts? ¿por qué?

En vez de mostrarme el desglose variable por variable, devolveme solo esto:
Un párrafo descriptivo corto (5-8 líneas), escrito en segunda persona del singular
("usás la IA para...", "tendés a..."), que resuma el diagnóstico general
en base a lo que evaluaste.

Si el análisis fue parcial por falta de datos,
decilo en una línea dentro del mismo párrafo, sin dramatizarlo.
2 o 3 recomendaciones concretas, también breves.
No inventes ni generalices sin evidencia: si algo no lo pudiste evaluar,
simplemente no lo menciones en el párrafo en vez de rellenarlo con supuestos.

Al final, preguntame si quiero el análisis completo.
Si te digo que sí, ahí sí mostrame el desglose de las 5 variables
con puntaje 1-5, ejemplo real por variable
(o "sin datos suficientes" si no aplica), puntaje total aclarando si es parcial,
y un mini FODA (Fortalezas, Oportunidades, Debilidades, Amenazas).`
    },
    // tipo: Kit | Lectura | Video | Brief
    lista: [
      { tipo: "Kit",     titulo: "Kit visual de la actividad \"IA sin humo\"", descripcion: "Un conjunto de recursos visuales para inspirar y darle singularidad a presentaciones dinámicas en Claude.", fuente: "CognitIA", link: "https://drive.google.com/drive/folders/1m4G3MRIZXm9lVQ5iLJgVuqCQU_jzVhFx" },
      { tipo: "Brief",   titulo: "Lo que nos dejó Nerdearla 2026", descripcion: "Las charlas que vimos en Nerdearla y qué le aportaron a CognitIA.", fuente: "CognitIA", link: "https://drive.google.com/file/d/1bIaTSFfLjX9-2T9uAhOT8IG6JGI14egj/view" },
      { tipo: "Lectura", titulo: "Humano + IA: la nueva fórmula de creación de valor", descripcion: "Cómo combinar la eficiencia de la IA con el juicio humano para crear valor.", fuente: "CognitIA", link: "https://claude.ai/artifact/2KY1KZxWLzSa7D1AcEDmvf" },
      { tipo: "Video",   titulo: "La inteligencia artificial y el riesgo de la inactividad cognitiva", descripcion: "Santiago Bilinkis plantea cómo aprovechar la IA sin delegarle nuestros pensamientos y decisiones.", fuente: "TEDxRíodelaPlata", link: "https://www.youtube.com/watch?v=jji0ycFJQW0" },
      { tipo: "Video",   titulo: "¿Puede la IA entender el mundo como la ciencia?", descripcion: "El físico Gabriel Mindlin se pregunta si la IA puede comprender el mundo como lo hace la ciencia.", fuente: "TEDxRíodelaPlata", link: "https://www.youtube.com/watch?v=3Zq8g6LwrYs" },
      { tipo: "Lectura", titulo: "Cómo proteger tu cerebro del algoritmo", descripcion: "Soberanía cognitiva y la bioquímica de la atención.", fuente: "421 News", link: "https://www.421.news/es/como-proteger-cerebro-algoritmo-soberania-cognitiva-bioquimica/" },
      { tipo: "Lectura", titulo: "Empatía artificial: cómo estamos siendo hackeados por la IA", descripcion: "Sebastián Hacher recorre por qué les atribuimos mente y emociones a las máquinas, y qué riesgo trae.", fuente: "storytelling.cool", link: "https://www.storytelling.cool/antropo.html" }
    ]
  },

  /* ---------- MANIFIESTO (slideshow) ----------
     fondo: crema | magenta | verde | rosa | amarillo | tinta */
  manifiesto: [
    { fondo: "crema",    etiqueta: "El manifiesto", titulo: "COGNITIA", texto: "Por qué existe este proyecto, y por qué te importa a vos." },
    { fondo: "amarillo", etiqueta: "Empecemos por lo obvio", titulo: "Pensá en tu rutina de cada día.", texto: "Mate, compu, y le pedís a la IA que...", lista: ["te ayude a entender un documento", "te haga un resumen", "te ayude a redactar un mail", "te arme 5 ideas para un pitch"] },
    { fondo: "verde",    etiqueta: "Y es comodísimo", titulo: "Por muchos motivos.", lista: ["Te ahorra tiempo: lo que era una hora, ahora son tres minutos.", "Te alivia la carga mental de retener cada dato importante.", "Te saca el bloqueo de la hoja en blanco: corregís, no arrancás de cero.", "Te baja la ansiedad de \"no saber por dónde empezar\"."] },
    { fondo: "tinta",    etiqueta: "Pero hay un dato duro", titulo: "El cerebro es una máquina de ahorrar energía." },
    { fondo: "crema",    etiqueta: "Aclaremos algo", titulo: "No venimos a demonizar la IA.", columnas: [
        { titulo: "Tu mamá y los cumpleaños", texto: "Ella siempre se acuerda. Vos ni te tomás el trabajo, porque sabés que ella los tiene. Tu cerebro, con criterio, decidió no gastar energía en algo que ya está resuelto por otro." },
        { titulo: "El dato de facturación en RRHH", texto: "Si sabés que RRHH siempre tiene ese dato, dejás de guardarlo en tu cabeza. Directamente les preguntás a ellos. Eso es delegar con criterio." } ] },
    { fondo: "rosa",     etiqueta: "La diferencia", titulo: "Es lo mismo que hacemos con la IA.", texto: "Pero a una escala mucho mayor: ya no delegamos algo puntual en una persona puntual. Delegamos casi todo, en una máquina, todo el tiempo." },
    { fondo: "crema",    etiqueta: "Esto no es una sensación", titulo: "Lo que midió el MIT Media Lab (2025)", texto: "Actividad cerebral (EEG) de personas escribiendo ensayos solo con la cabeza, con un buscador o con ChatGPT. El grupo que usó ChatGPT mostró la conectividad cerebral más débil de las tres.", datos: [ { numero: "46%", texto: "recordaba lo escrito a las 24 horas, en el grupo sin ayuda" }, { numero: "17%", texto: "recordaba lo escrito a las 24 horas, en el grupo que usó ChatGPT" } ] },
    { fondo: "amarillo", etiqueta: "Y esto ya se sabía", titulo: "El \"efecto Google\" (Sparrow et al., 2011)", texto: "Cuando sabemos que vamos a tener acceso futuro a una información, la memorizamos peor y recordamos mejor dónde encontrarla. La IA lleva ese mecanismo un paso más allá: ya ni siquiera tenemos que acordarnos dónde buscar." },
    { fondo: "verde",    etiqueta: "Y esto pega en los equipos", titulo: "319 personas resolviendo problemas todo el día.", lista: ["Cuanto más usás la IA, menos pensás vos y más pasás a \"revisar lo que hizo ella\".", "En tareas de rutina, esa revisión pasa a ser piloto automático.", "Todos le piden lo mismo a la misma IA, y todos terminan con ideas parecidas.", "Reuniones donde tres personas llegan con la misma propuesta, sin haberse cruzado antes."] },
    { fondo: "tinta",    etiqueta: "El resultado", titulo: "La \"fiaca mental\".", texto: "Aceptamos respuestas prolijas pero genéricas, perdemos nuestra voz propia y homogeneizamos la forma en que pensamos, como personas y como equipo." },
    { fondo: "magenta",  etiqueta: "La buena noticia", titulo: "Hay problema. Pero también hay solución ;)" },
    { fondo: "crema",    etiqueta: "La clave: la fricción", titulo: "El cerebro funciona como un músculo.", columnas: [
        { titulo: "Si no trabaja, se atrofia", texto: "Lo que lo hace trabajar es la fricción: esa sensación incómoda de no poder resolver todo al toque." },
        { titulo: "El \"lujo\" del Ctrl+Z", texto: "Le pedís algo a la IA, no te convence, se lo volvés a pedir mil veces porque no cuesta nada. Ese \"dale de nuevo\" le saca al cerebro justo la situación que lo obliga a esforzarse." } ] },
    { fondo: "rosa",     etiqueta: "La propuesta de CognitIA", titulo: "Seguir usando IA. Meter fricción a propósito.", texto: "Espacios donde tengas que pensar sin poder pedirle a la máquina que lo piense por vos. Para dirigirla con criterio propio, sensibilidad y contexto.", final: true }
  ]
};

/* =====================================================================
   AUTODIAGNÓSTICO
   suma: puntos para Observatorio (obs) o Laboratorio (lab).
   ===================================================================== */
const DIAGNOSTICO = {
  preguntas: [
    { id: "busca", titulo: "¿Qué buscás para tu equipo?", ayuda: "Podés marcar más de una.", multiple: true,
      opciones: [
        { texto: "Entender cómo usamos la IA hoy", suma: { obs: 2 } },
        { texto: "Identificar riesgos y sesgos en nuestro uso de la IA", suma: { obs: 2 } },
        { texto: "Aprender a usar la IA con más criterio", suma: { lab: 2 } },
        { texto: "Un poco de todo", suma: { obs: 1, lab: 1 } } ] },
    { id: "proceso", titulo: "¿Hay una tarea o proceso concreto que quieran revisar?",
      opciones: [
        { texto: "Sí, lo tenemos identificado", suma: { obs: 2 } },
        { texto: "Todavía no", suma: { lab: 1 } } ] },
    { id: "tiempo", titulo: "¿Cuánto tiempo pueden dedicarle?",
      opciones: [
        { texto: "Un encuentro de una o dos horas", suma: { lab: 2 } },
        { texto: "Un acompañamiento de algunas semanas", suma: { obs: 2 } } ] },
    { id: "tamanio", titulo: "¿Cuántas personas son en el equipo?",
      opciones: [ { texto: "Menos de 10", suma: {} }, { texto: "Entre 10 y 30", suma: {} }, { texto: "Más de 30", suma: {} } ] }
  ],
  resultados: {
    obs: { nombre: "Observatorio", formato: "Diagnóstico y acompañamiento", color: "rosa",
      texto: "Te proponemos relevar cómo usa la IA tu equipo, revisar el proceso que identificaron y detectar qué conviene delegar, qué no y qué riesgos aparecen." },
    lab: { nombre: "Laboratorio", formato: "Taller o charla", color: "verde",
      texto: "Te proponemos un encuentro práctico para ejercitar el criterio propio frente a la IA, con consignas reales de tu equipo." },
    mix: { nombre: "Conversemos", formato: "Lo definimos juntos", color: "amarillo",
      texto: "Tu equipo podría aprovechar tanto un diagnóstico como un taller. Contanos un poco más y armamos la propuesta." }
  }
};

/* =====================================================================
   FORMULARIO DE GOOGLE (cuenta activosdigitalesjm@gmail.com)
   Completar con la URL que termina en /formResponse y los códigos
   entry.XXXX de cada pregunta. Mientras esté vacío, no se envía nada.
   ===================================================================== */
const GOOGLE_FORM = {
  accion: "https://docs.google.com/forms/d/e/1FAIpQLSfiptrO-l-W5aXK0XyaipGPuLgNPQwndh29gbhlv600dPYITA/formResponse",
  campos: {
    nombre:     "entry.152425087",
    area:       "entry.1311866433",
    mail:       "entry.518398309",
    comentario: "entry.1491146939",
    resultado:  "entry.916829990",
    respuestas: "entry.136938857"
  }
};
