/**
 * ============================================================
 *  CONFIGURACIÓN DEL SITIO DE HOWL
 *  Este sitio usa el mismo motor que la plantilla de clientes (carpeta plantilla/).
 *  Formato de textos: [resaltado]  *negrita*  \n = salto de línea
 *  Guía completa de opciones: README.md
 * ============================================================
 */

/* ── Paquetes: se usan en las tarjetas de precios y en los botones ── */
const HOWL_WA = {
  diagnostico: "Hola, quiero un diagnóstico para mi negocio.",
  basico: "Hola, me interesa el paquete Básico (Presencia).",
  intermedio: "Hola, me interesa el paquete Intermedio (Atención automática).",
  completo: "Hola, me interesa el paquete Completo (Crecimiento).",
};

window.CONFIG = {

  /* ── Negocio ── */
  business: {
    name: "HOWL",
    tagline: "Páginas web y WhatsApp con IA para negocios de Durango",
    description: "Páginas web, perfil de Google y asistente de WhatsApp que atiende, agenda y da seguimiento por ti. Negocios de Durango.",
    logo: "assets/images/logoHowl.png",   // Vacío = muestra el nombre como texto
  },

  /* ── Colores (se aplican como variables CSS) ── */
  theme: {
    // Paleta: ash grey #cad2c5 · muted teal #84a98c · deep teal #52796f
    //         dark slate grey #354f52 · charcoal blue #2f3e46
    primaryColor: "#52796f",
    primaryLight: "#84a98c",
    primaryDark: "#354f52",
    accentColor: "#84a98c",
    gradientStart: "#52796f",   // botones y resaltados sobre fondo claro
    gradientEnd: "#354f52",
    heroStart: "#354f52",       // fondo del hero y secciones oscuras
    heroEnd: "#2f3e46",
    surfaceColor: "#f1f4ef",    // fondo de secciones alternas (ash grey muy claro)
    surfaceAlt: "#e4e9e1",
    borderColor: "#dde3da",
    textPrimary: "#2f3e46",
    textSecondary: "#4f5f63",
    darkColor: "#2f3e46",       // pie de página
    onDarkBg: "#cad2c5",        // botón principal sobre fondo oscuro
    onDarkText: "#2f3e46",
  },

  /* ── WhatsApp ── */
  whatsapp: {
    number: "526183716204",       // Código de país + número, sin + ni espacios
    message: "Hola, vi su sitio web y me gustaría más información.",
  },

  /* ── Contacto ── */
  contact: {
    email: "morealan07@gmail.com",
    phone: "+52 618 371 6204",
    address: "Durango, Durango, México",
    city: "Durango",              // Para Google (datos estructurados)
    region: "Durango",
    hours: "Lunes a Viernes: 9:00 – 18:00 | Sábado: 10:00 – 14:00",
    formspreeId: "xjkvqzlp",      // Solo se usa si un formulario no pide sendVia: "whatsapp"
  },

  maps: { embedQuery: "Durango, Durango, México", zoom: 13 },

  /* ── Redes sociales (vacío = no se muestra) ── */
  social: { facebook: "", instagram: "", tiktok: "", twitter: "", linkedin: "", youtube: "" },

  /* ── SEO ── */
  seo: {
    siteUrl: "https://lordalan7.github.io/staticWebsite/",
    ogImage: "assets/images/howlLogo2.jpeg",
    schemaType: "LocalBusiness",
  },

  /* ── Menú ── */
  navigation: [
    { label: "Inicio", href: "index.html" },
    { label: "Paquetes", href: "servicios.html" },
    { label: "Nosotros", href: "nosotros.html" },
    { label: "Contacto", href: "contacto.html" },
  ],
  navCta: { text: "Pedir diagnóstico", href: "contacto.html" },

  /* ════════════════════════════════════════════
     PÁGINAS: qué secciones lleva cada una y en qué orden.
     Quitar una sección de la lista = desaparece del sitio.
     Una sección puede llevar textos propios: { type: "cta", title: "..." }
     ════════════════════════════════════════════ */
  pages: {
    index: [
      "hero",
      "stats",
      "services",
      "chatDemo",
      "useCases",
      { type: "pricing", button: { text: "Comparar paquetes a detalle →", href: "servicios.html#comparar", style: "dark" } },
      "whyUs",
      "gallery",
      {
        type: "services", id: "demos", button: null,
        subtitle: "Demos", title: "Así se vería [tu página]",
        text: "Sitios de ejemplo hechos con nuestra plantilla. Ábrelos desde tu celular.",
        items: [
          { icon: "toothbrush", title: "Consultorio dental", description: "Tratamientos, citas por WhatsApp y ubicación.", button: { text: "Ver demo →", href: "plantilla/?demo=dental", style: "outline-dark" } },
          { icon: "stethoscope", title: "Clínica médica", description: "Especialidades, consultas y horarios.", button: { text: "Ver demo →", href: "plantilla/?demo=clinica", style: "outline-dark" } },
          { icon: "house", title: "Inmobiliaria", description: "Compra, renta y asesoría por WhatsApp.", button: { text: "Ver demo →", href: "plantilla/?demo=inmobiliaria", style: "outline-dark" } },
        ],
      },
      "faq",
      "cta",
    ],
    servicios: [
      { type: "pageHero", subtitle: "Paquetes y precios", title: "Elige cómo [crecer]",
        text: "Un pago único de instalación y una mensualidad fija que cubre mantenimiento, soporte y herramientas." },
      "pricing",
      "compare",
      "useCases",
      "steps",
      "faq",
      "cta",
    ],
    nosotros: [
      { type: "pageHero", subtitle: "Conócenos", title: "Sobre [HOWL]", text: "Un proyecto de Durango para que los negocios locales atiendan mejor por WhatsApp." },
      "about",
      "whyUs",
      "steps",
      "cta",
    ],
    contacto: [
      { type: "pageHero", subtitle: "Diagnóstico sin costo", title: "Hablemos de [tu negocio]",
        text: "Cuéntanos cómo atiendes hoy y te recomendamos el paquete que te conviene." },
      "contact",
    ],
  },

  /* ════════════════════════════════════════════
     CONTENIDO DE CADA SECCIÓN
     ════════════════════════════════════════════ */
  hero: {
    subtitle: "/ Durango · Páginas web y WhatsApp con IA",
    title: "TU NEGOCIO\nATIENDE Y AGENDA\nPOR [WHATSAPP]",
    text: "Aunque estés ocupado. Instalamos tu página web y un asistente de WhatsApp que responde, agenda citas y da seguimiento por ti.",
    features: [
      { icon: "globe", text: "Página web + Google" },
      { icon: "bot", text: "Asistente de WhatsApp 24/7" },
      { icon: "calendar", text: "Citas y recordatorios" },
      { icon: "map-pin", text: "Soporte local en Durango" },
    ],
    buttons: [
      { text: "Quiero un diagnóstico →", whatsapp: HOWL_WA.diagnostico },
      { text: "Ver paquetes", href: "#paquetes", style: "outline" },
    ],
  },

  // Solo compromisos reales del servicio (ver propuesta).
  stats: {
    tagline: "Cada mensaje sin respuesta es un cliente que se va con la competencia. *Nosotros respondemos por ti.*",
    items: [
      { value: "24/7", label: "Respuesta en WhatsApp" },
      { value: "7–10", label: "Días hábiles para tu página" },
      { value: "15", label: "Días de ajustes incluidos" },
    ],
  },

  // Qué resolvemos. También alimenta la columna "Servicios" del pie de página.
  services: {
    subtitle: "Qué resolvemos",
    title: "Atiende, agenda y da [seguimiento]",
    text: "Tres niveles que crecen contigo. Empieza con lo básico y sube de paquete cuando lo necesites.",
    href: "servicios.html",
    button: { text: "Ver paquetes y precios →", href: "servicios.html" },
    items: [
      { icon: "globe", title: "Presencia", price: "Básico",
        description: "Página web, perfil de Google Business y botón de WhatsApp para que te encuentren y te escriban con un toque." },
      { icon: "bot", title: "Atención automática", price: "Intermedio",
        description: "Un asistente con IA responde tu WhatsApp 24/7, toma los datos del cliente y deja la cita o visita lista." },
      { icon: "trending-up", title: "Crecimiento", price: "Completo",
        description: "CRM, bandeja compartida para tu equipo, campañas de reactivación y reportes de cuántos clientes llegan." },
    ],
  },

  chatDemo: {
    subtitle: "Así funciona",
    title: "Tu asistente, [respondiendo por ti]",
    text: "Una conversación real de ejemplo. El asistente usa los precios, horarios y respuestas de tu negocio.",
    note: "Conversaciones de ejemplo. Precios y horarios ilustrativos.",
    conversations: [
      {
        icon: "toothbrush", label: "Consultorio dental",
        contact: "Dental Sonrisa",
        title: "Un paciente escribe a las 11 de la noche",
        points: [
          "Responde aunque no haya nadie en recepción.",
          "Pide nombre y horario, y deja la cita lista para confirmar.",
          "Un día antes manda el recordatorio para reducir las faltas.",
        ],
        button: { text: "Lo quiero para mi consultorio →", whatsapp: HOWL_WA.intermedio },
        messages: [
          { from: "client", time: "11:04 p.m.", text: "Hola, ¿cuánto cuesta una limpieza?" },
          { from: "bot", time: "11:04 p.m.", text: "¡Hola! 😊 La limpieza dental cuesta *$550* e incluye revisión general. ¿Te gustaría agendar una cita?" },
          { from: "client", time: "11:05 p.m.", text: "Sí, ¿tienen el jueves en la tarde?" },
          { from: "bot", time: "11:05 p.m.", text: "Claro. El jueves tenemos *4:00 pm* o *6:30 pm*. ¿Cuál prefieres y a nombre de quién la registro?" },
          { from: "client", time: "11:06 p.m.", text: "6:30, a nombre de Laura Gómez" },
          { from: "bot", time: "11:06 p.m.", text: "¡Listo, Laura! Tu cita del jueves a las 6:30 pm queda registrada y recepción te la confirma mañana. Un día antes te mando un recordatorio. 🦷" },
        ],
      },
      {
        icon: "house", label: "Inmobiliaria",
        contact: "Casa Durango",
        title: "Un interesado escribe por un anuncio",
        points: [
          "Manda fotos, precio y requisitos al momento.",
          "Pregunta si compra o renta, su presupuesto y forma de pago.",
          "Propone horario de visita y da seguimiento si no responde.",
        ],
        button: { text: "Lo quiero para mi inmobiliaria →", whatsapp: HOWL_WA.intermedio },
        messages: [
          { from: "client", time: "7:40 p.m.", text: "Hola, vi el anuncio de la casa de 3 recámaras. ¿Sigue disponible?" },
          { from: "bot", time: "7:40 p.m.", text: "¡Hola! Sí, sigue disponible 🏡 Tiene 3 recámaras, 2 baños y cochera para 2 autos. Precio: *$1,850,000*. ¿Buscas comprar o rentar?" },
          { from: "client", time: "7:41 p.m.", text: "Comprar, con crédito INFONAVIT" },
          { from: "bot", time: "7:41 p.m.", text: "Perfecto, acepta INFONAVIT. ¿Cuál es tu presupuesto aproximado y qué día te gustaría visitarla?" },
          { from: "client", time: "7:43 p.m.", text: "Hasta 2 millones. ¿El sábado en la mañana?" },
          { from: "bot", time: "7:43 p.m.", text: "¡Agendado! *Sábado a las 11:00 am* con un asesor. Te mando la ubicación un día antes. Si no puedes, avísame por aquí y la movemos." },
        ],
      },
    ],
  },

  useCases: {
    subtitle: "Por giro",
    title: "Así funciona en [tu negocio]",
    tabs: [
      {
        icon: "stethoscope", label: "Clínicas y dentistas",
        items: [
          { tag: "Básico", title: "Te encuentran en Google", text: "Un paciente busca \"dentista cerca de mí\", te encuentra en Google con fotos, horarios y reseñas, y te escribe por WhatsApp con un toque." },
          { tag: "Intermedio", title: "Citas aunque estés cerrado", text: "A las 11 de la noche alguien pregunta cuánto cuesta una limpieza. El asistente responde, pide nombre y horario, y deja la cita lista para que recepción la confirme. Un día antes, el paciente recibe su recordatorio." },
          { tag: "Completo", title: "Pacientes que regresan", text: "Recepción ve en el CRM quién pidió cita, quién faltó y quién no ha vuelto en 6 meses, y les manda un recordatorio de limpieza o revisión. Cada mes recibes cuántas citas llegaron por WhatsApp." },
        ],
      },
      {
        icon: "house", label: "Inmobiliarias",
        items: [
          { tag: "Básico", title: "Tus propiedades, en línea", text: "Página con tus propiedades destacadas y botón de WhatsApp; perfil de Google con la ubicación de tu oficina." },
          { tag: "Intermedio", title: "Ningún interesado sin respuesta", text: "Un interesado escribe por un anuncio de una casa. El asistente le manda fotos, precio y requisitos, pregunta si compra o renta, su presupuesto y forma de pago, y propone horario de visita. Si no responde, recibe seguimiento a los 2 días." },
          { tag: "Completo", title: "Cada prospecto, con su asesor", text: "Cada prospecto entra al CRM con la propiedad que le interesó y se asigna a un asesor. Ves cuántos prospectos llegaron, cuántos visitaron y cuántos cerraron, por asesor y por anuncio." },
        ],
      },
    ],
  },

  pricing: {
    subtitle: "Paquetes",
    title: "Precios [claros], sin sorpresas",
    text: "Un pago único de instalación y una mensualidad fija que cubre mantenimiento, soporte y herramientas.",
    note: "Precios en pesos mexicanos. Si necesitas factura, se agrega IVA. Puedes empezar con el Básico y subir de paquete cuando quieras, abonando lo ya pagado de instalación.",
    plans: [
      {
        name: "Básico", label: "Presencia",
        price: "$4,500", priceNote: "Instalación, pago único (o 3 pagos de $1,500)",
        monthly: "$499", monthlyNote: "al mes",
        ideal: "Ideal para negocios sin página o solo con Facebook.",
        features: [
          "Página web de hasta 5 secciones, adaptada a celular",
          "Dominio propio (.com o .com.mx) y hosting",
          "Perfil de Google Business: horarios, fotos, servicios y mapa",
          "Botón de WhatsApp en la página y en Google",
          "Mensualidad: hosting, seguridad, respaldos y 1 cambio de contenido al mes",
        ],
        delivery: "Entrega en 7 a 10 días hábiles",
        button: { text: "Quiero el Básico", whatsapp: HOWL_WA.basico, style: "dark" },
      },
      {
        name: "Intermedio", label: "Atención automática", featured: true, badge: "Recomendado",
        price: "$9,900", priceNote: "Instalación, pago único",
        monthly: "$1,990", monthlyNote: "al mes",
        ideal: "Ideal para negocios que reciben muchos mensajes y citas.",
        features: [
          "*Todo lo del Básico, más:*",
          "Asistente con IA en tu WhatsApp (API oficial) que responde 24/7",
          "Captura nombre, servicio o propiedad, presupuesto y horario",
          "Agenda citas y pasa a una persona cuando hace falta",
          "Recordatorios un día antes y seguimiento a quien no respondió",
          "Mensualidad: hasta 1,000 conversaciones, soporte en horario hábil y reporte mensual",
        ],
        delivery: "Entrega en 2 a 3 semanas",
        button: { text: "Quiero el Intermedio", whatsapp: HOWL_WA.intermedio },
      },
      {
        name: "Completo", label: "Crecimiento",
        price: "$19,900", priceNote: "Instalación, pago único",
        monthly: "$3,490", monthlyNote: "al mes",
        ideal: "Ideal para negocios con equipo y varios asesores o doctores.",
        features: [
          "*Todo lo del Intermedio, más:*",
          "CRM con tablero por etapa e historial de mensajes",
          "Hasta 3 usuarios en la misma bandeja de WhatsApp",
          "Integraciones: Google Calendar, formularios, Facebook, Instagram y anuncios",
          "Campañas de reactivación con plantillas aprobadas por WhatsApp",
          "Reporte mensual, llamada de revisión de 30 min y soporte prioritario",
        ],
        delivery: "Entrega en 4 a 5 semanas",
        button: { text: "Quiero el Completo", whatsapp: HOWL_WA.completo, style: "dark" },
      },
    ],
  },

  compare: {
    subtitle: "Comparativa",
    title: "Qué incluye [cada paquete]",
    columns: ["Básico", "Intermedio", "Completo"],
    highlight: 1,   // Columna destacada (0 = primera)
    rows: [
      { label: "Instalación (pago único)", values: ["$4,500", "$9,900", "$19,900"] },
      { label: "Mensualidad", values: ["$499", "$1,990", "$3,490"] },
      { label: "Página web + Google Business + botón de WhatsApp", values: [true, true, true] },
      { label: "Asistente con IA en WhatsApp 24/7", values: [false, true, true] },
      { label: "Recordatorios y seguimiento automático", values: [false, true, true] },
      { label: "Conversaciones con la IA al mes", values: [false, "Hasta 1,000", "Hasta 1,000"] },
      { label: "CRM, bandeja compartida (3 usuarios) e integraciones", values: [false, false, true] },
      { label: "Campañas de reactivación", values: [false, false, true] },
      { label: "Reporte mensual", values: [false, "Sencillo", "Con llamada de revisión"] },
      { label: "Soporte", values: ["Por WhatsApp", "Horario hábil", "Prioritario, mismo día"] },
      { label: "Entrega", values: ["7 a 10 días hábiles", "2 a 3 semanas", "4 a 5 semanas"] },
    ],
    note: "Precios en MXN. Si necesitas factura, se agrega IVA.",
  },

  // Compromisos (en lugar de cifras inventadas)
  whyUs: {
    subtitle: "Nuestros compromisos",
    title: "Trabajar con [HOWL]",
    items: [
      { icon: "map-pin", title: "Local en Durango", description: "Instalamos y atendemos aquí, con soporte en español y por WhatsApp." },
      { icon: "key-round", title: "Lo tuyo es tuyo", description: "Dominio, número de WhatsApp, contactos y datos quedan a tu nombre. Si cancelas, te los entregamos." },
      { icon: "tag", title: "Precio fijo", description: "Mensualidad fija. Los cambios grandes se cotizan antes de hacerlos." },
      { icon: "wrench", title: "15 días de ajustes", description: "Después de entregar, ajustamos el asistente con tus conversaciones reales sin costo extra." },
    ],
  },

  steps: {
    subtitle: "Cómo trabajamos",
    title: "De la primera llamada a [tu entrega]",
    note: "Los tiempos cuentan desde que recibimos el anticipo y tu información.",
    items: [
      { tag: "Días 1 a 3", title: "Reunión de arranque", text: "Llamada o visita de 20 minutos. Reunimos tu logo, fotos, servicios, precios y preguntas frecuentes." },
      { tag: "Básico · 7 a 10 días hábiles", title: "Página y Google en línea", text: "Tu página web y tu perfil de Google Business publicados, con una ronda de cambios." },
      { tag: "Intermedio · 2 a 3 semanas", title: "Se suma el asistente de WhatsApp", text: "Incluye la verificación de tu número ante Meta, que puede tardar de 2 a 7 días y no depende de nosotros." },
      { tag: "Completo · 4 a 5 semanas", title: "CRM, integraciones y capacitación", text: "Conectamos tus herramientas y capacitamos a tu equipo en una sesión de 1 hora." },
      { tag: "15 días después", title: "Ajustes con conversaciones reales", text: "Afinamos las respuestas del asistente con lo que preguntan tus clientes, sin costo extra." },
    ],
  },

  faq: {
    subtitle: "Preguntas frecuentes",
    title: "Formas de pago y [condiciones]",
    items: [
      { q: "¿Cómo se paga la instalación?", a: "50% de anticipo para arrancar y 50% al entregar y aprobar el trabajo. El paquete Básico también se puede pagar en 3 pagos de $1,500 (anticipo y dos mensuales)." },
      { q: "¿Cuándo empiezo a pagar la mensualidad?", a: "Al entregar, no antes. Se paga los primeros 5 días de cada mes por transferencia o depósito." },
      { q: "¿Hay plazo forzoso?", a: "En Intermedio y Completo el plazo mínimo es de 3 meses. Después puedes cancelar cuando quieras con 30 días de aviso." },
      { q: "¿Qué pasa con mi página y mis datos si cancelo?", a: "Lo tuyo es tuyo: el dominio, el número de WhatsApp, tus contactos y tus datos quedan a tu nombre. Si cancelas, te los entregamos." },
      { q: "¿Los mensajes de WhatsApp tienen costo extra?", a: "La mensualidad incluye los cargos de Meta para el uso normal: respuestas, confirmaciones y recordatorios. Las campañas masivas de promoción se cotizan aparte según volumen." },
      { q: "¿Puedo cambiar de paquete después?", a: "Sí. Puedes empezar con el Básico y subir cuando quieras; lo que ya pagaste de instalación se abona al nuevo paquete." },
      { q: "¿Hay descuento por pago anual?", a: "Sí. Pagando 12 meses por adelantado, te regalamos 2 meses." },
      { q: "¿Dan factura?", a: "Sí. Si necesitas factura, se agrega el IVA a los precios." },
      { q: "¿Qué necesito para empezar?", a: "Tu logo, fotos, lista de servicios con precios y las preguntas que más te hacen tus clientes. Si no tienes algo, te ayudamos a armarlo en la reunión de arranque." },
      { q: "¿Qué pasa si quiero cambios grandes?", a: "Nuevas secciones, rediseño o integraciones adicionales se cotizan aparte antes de hacerlos. Nunca cobramos algo que no hayas aprobado." },
    ],
  },

  // Portafolio. TODO: cambia los pies de foto por el giro o lo que se hizo en cada proyecto.
  gallery: {
    subtitle: "Portafolio",
    title: "Proyectos [realizados]",
    text: "Algunos sitios que hemos desarrollado.",
    items: [
      { src: "assets/images/gallery/desistemSS.PNG", alt: "Sitio web de Desistem", caption: "Desistem" },
      { src: "assets/images/gallery/humoRosaSS.PNG", alt: "Sitio web de Humo Rosa", caption: "Humo Rosa" },
      { src: "assets/images/gallery/tokyoSushiSS.PNG", alt: "Sitio web de Tokyo Sushi", caption: "Tokyo Sushi" },
      { src: "assets/images/gallery/staticWebSS.PNG", alt: "Plantilla de sitio web HOWL", caption: "Plantilla HOWL" },
    ],
  },

  about: {
    title: "Nuestra [Historia]",
    history: "HOWL es un proyecto nuevo de Durango que ayuda a negocios locales a tener presencia digital: páginas web profesionales, perfil de Google y atención por WhatsApp. Trabajamos de cerca con cada cliente, con soporte en español y por WhatsApp.",
    mission: "Que cualquier negocio de Durango pueda atender, agendar y dar seguimiento por WhatsApp sin contratar más personal.",
    vision: "Ser el aliado digital de confianza de clínicas, consultorios e inmobiliarias en Durango.",
    values: ["Trato cercano", "Precios claros", "Lo tuyo es tuyo", "Soporte local"],
    image: { src: "assets/images/howlLogo2.jpeg", alt: "Logo de HOWL" },
  },

  // Vacío = la sección no se muestra. Ejemplo: { name: "Nombre", role: "Puesto", photo: "assets/images/foto.jpg" }
  team: { subtitle: "Nuestro Equipo", title: "Quién te [atiende]", items: [] },

  // Solo reseñas reales. Vacío = la sección no se muestra.
  testimonials: {
    subtitle: "Testimonios",
    title: "Lo que dicen nuestros [clientes]",
    items: [],   // Ejemplo: { name: "Nombre", role: "Negocio", text: "Reseña", rating: 5 }
  },

  // Formulario de diagnóstico: abre WhatsApp con las respuestas
  contactSection: {
    formTitle: "Pide tu diagnóstico",
    formText: "Responde estas preguntas y se abrirá WhatsApp con tu mensaje listo. Te recomendamos el paquete que te conviene, sin compromiso.",
    sendVia: "whatsapp",
    waIntro: HOWL_WA.diagnostico,
    submitText: "Enviar por WhatsApp →",
    fields: [
      { name: "nombre", label: "Tu nombre", waLabel: "Nombre", required: true, placeholder: "Nombre y apellido" },
      { name: "negocio", label: "Nombre del negocio", waLabel: "Negocio", placeholder: "Ej. Dental López" },
      { name: "giro", label: "Giro", type: "select", required: true,
        options: ["Consultorio dental", "Clínica o consultorio médico", "Inmobiliaria", "Otro"] },
      { name: "mensajes", label: "¿Cuántos mensajes recibes al día?", waLabel: "Mensajes al día", type: "select",
        options: ["Menos de 10", "De 10 a 30", "Más de 30", "No sé"] },
      { name: "pagina", label: "¿Tienes página web?", waLabel: "Página web", type: "select",
        options: ["Sí", "Solo Facebook o Instagram", "No"] },
      { name: "comentarios", label: "¿Algo más que debamos saber?", waLabel: "Comentarios", type: "textarea", rows: 3,
        placeholder: "Por ejemplo: cuántas personas atienden, qué te preguntan más…" },
    ],
  },

  cta: {
    title: "¿Cuántos clientes se te van por no contestar a tiempo?",
    text: "Agenda una llamada o visita de 20 minutos. Te recomendamos el paquete que te conviene y arrancamos en la misma semana.",
    button: { text: "Agendar mi diagnóstico →", whatsapp: HOWL_WA.diagnostico },
  },

  /* ── Banner de cookies (null = no se muestra) ── */
  cookies: {
    message: "Utilizamos cookies para mejorar tu experiencia en nuestro sitio web.",
    acceptText: "Aceptar",
    rejectText: "Rechazar",
  },

  footerCredit: "Hecho en Durango",
};
