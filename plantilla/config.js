/**
 * ============================================================
 *  CONFIGURACIÓN DEL SITIO — PLANTILLA GENÉRICA
 *
 *  Este es el único archivo que hay que editar para cada cliente.
 *  Presets por giro listos para copiar: presets/dental.js, clinica.js, inmobiliaria.js
 *
 *  Formato de textos: [resaltado]  *cursiva*  \n = salto de línea
 *  Una sección sin contenido (lista vacía) no se muestra.
 *
 *  ⚠ Antes de entregar: cambia el WhatsApp, el teléfono y el correo
 *    por los del cliente, y pon demo: false.
 * ============================================================
 */
window.CONFIG = {

  // Muestra el aviso "Sitio de demostración" y pide a Google no indexar. false para clientes reales.
  demo: "Sitio de demostración · Hecho por HOWL",

  business: {
    name: "Tu Negocio",
    tagline: "Atención cercana en Durango",
    description: "Describe en una o dos frases qué hace el negocio y para quién.",
    logo: "",                 // Ruta a la imagen del logo. Vacío = muestra el nombre como texto
    homeHref: "#inicio",
  },

  theme: {
    primaryColor: "#0369a1",
    primaryLight: "#38bdf8",
    primaryDark: "#0c4a6e",
    accentColor: "#06b6d4",
    gradientStart: "#0ea5e9",
    gradientEnd: "#0369a1",
    surfaceColor: "#f0f9ff",
    textPrimary: "#0f172a",
    textSecondary: "#475569",
  },

  whatsapp: {
    number: "526183716204",   // ⚠ Número del cliente: código de país + número, sin + ni espacios
    message: "Hola, vi su sitio web y me gustaría más información.",
  },

  contact: {
    phone: "+52 618 371 6204",  // ⚠ Cambiar por el del cliente
    email: "",
    address: "Durango, Durango, México",
    street: "",               // Calle y número, para Google
    city: "Durango",
    region: "Durango",
    hours: "Lunes a Viernes: 9:00 – 18:00 | Sábado: 10:00 – 14:00",
    formspreeId: "",          // Vacío = el formulario arma el mensaje y abre WhatsApp
  },

  maps: { embedQuery: "Durango, Durango, México", zoom: 14 },

  social: { facebook: "", instagram: "", tiktok: "", twitter: "", linkedin: "", youtube: "" },

  seo: {
    siteUrl: "",              // URL final del sitio, con / al final
    ogImage: "",
    schemaType: "LocalBusiness",   // Dentist, MedicalClinic, RealEstateAgent, Restaurant…
  },

  /* ── Menú: en una sola página los enlaces son anclas (#seccion) ── */
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
  ],
  navCta: { text: "WhatsApp", whatsapp: "" },

  /* ── Secciones de la página, en orden. Quita una de la lista para ocultarla.
       Tipos: hero, stats, services, servicesDetail, whyUs, testimonials,
              gallery, about, team, contact, cta, pageHero ── */
  pages: {
    index: ["hero", "services", "whyUs", "about", "team", "testimonials", "gallery", "contact", "cta"],
  },

  hero: {
    subtitle: "/ Durango, Dgo.",
    title: "EL NOMBRE O LA\nPROMESA DE\nTU [NEGOCIO]",
    text: "Una frase corta que diga qué ofreces y por qué elegirte.",
    features: [
      { icon: "sparkles", text: "Beneficio uno" },
      { icon: "map-pin", text: "Ubicación céntrica" },
      { icon: "message-circle", text: "Atención por WhatsApp" },
      { icon: "clock", text: "Horario amplio" },
    ],
    buttons: [
      { text: "Escríbenos por WhatsApp →", whatsapp: "" },
      { text: "Ver servicios", href: "#servicios", style: "outline" },
    ],
    media: null,              // { type: "image", src: "assets/foto.jpg", alt: "..." } o { type: "video", src: "..." }
  },

  stats: { tagline: "", circleText: "", items: [] },

  services: {
    subtitle: "Servicios",
    title: "Lo que [Ofrecemos]",
    text: "Una línea que resuma los servicios.",
    href: "#servicios",
    items: [
      { icon: "star", title: "Servicio uno", description: "Descripción breve del servicio.", price: "" },
      { icon: "star", title: "Servicio dos", description: "Descripción breve del servicio.", price: "" },
      { icon: "star", title: "Servicio tres", description: "Descripción breve del servicio.", price: "" },
    ],
  },

  whyUs: {
    subtitle: "¿Por qué elegirnos?",
    title: "Lo que nos [distingue]",
    items: [
      { icon: "handshake", title: "Trato cercano", description: "Atención personal en cada visita." },
      { icon: "map-pin", title: "En Durango", description: "Fácil de encontrar y con estacionamiento cerca." },
      { icon: "message-circle", title: "Respuesta rápida", description: "Escríbenos por WhatsApp y te respondemos en horario hábil." },
    ],
  },

  about: {
    title: "Sobre [Nosotros]",
    history: "Cuenta en pocas líneas quiénes son, desde cuándo atienden y qué los hace diferentes.",
    mission: "",
    vision: "",
    values: [],
    image: null,              // { src: "assets/local.jpg", alt: "Fachada del negocio" }
  },

  // Solo personas reales. Vacío = no se muestra.
  team: { subtitle: "Equipo", title: "Quién te [atiende]", items: [] },

  // Solo reseñas reales (por ejemplo, copiadas de Google). Vacío = no se muestra.
  testimonials: { subtitle: "Opiniones", title: "Lo que dicen nuestros [clientes]", items: [] },

  gallery: { subtitle: "Galería", title: "Conoce el [lugar]", items: [] },

  contactSection: {
    subtitle: "Contacto",
    title: "¿Hablamos?",
    formTitle: "Envíanos un mensaje",
    formText: "Llena el formulario y se abrirá WhatsApp con tu mensaje listo.",
  },

  cta: {
    title: "¿Listo para visitarnos?",
    text: "Escríbenos por WhatsApp y te atendemos hoy mismo.",
    button: { text: "Escribir por WhatsApp →", whatsapp: "" },
  },

  cookies: null,              // Solo si el sitio usa cookies (por ejemplo, Google Analytics)

  footerCredit: "Sitio web por HOWL",
};
