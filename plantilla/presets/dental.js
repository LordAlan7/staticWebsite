/**
 * PRESET: CONSULTORIO DENTAL
 * Para usarlo con un cliente: nuevo-cliente.ps1 -Giro dental (lo copia como config.js).
 * ⚠ Cambia nombre, WhatsApp, teléfono, dirección, precios y pon demo: false.
 */
window.CONFIG = {
  demo: "Sitio de demostración para consultorios dentales · Hecho por HOWL",

  business: {
    name: "Dental Sonrisa",
    tagline: "Consultorio dental en Durango",
    description: "Consultorio dental en Durango: limpiezas, resinas, ortodoncia y más. Agenda tu cita por WhatsApp.",
    logo: "",
    homeHref: "#inicio",
  },

  theme: {
    primaryColor: "#0f766e",
    primaryLight: "#5eead4",
    primaryDark: "#134e4a",
    accentColor: "#14b8a6",
    gradientStart: "#14b8a6",
    gradientEnd: "#0f766e",
    surfaceColor: "#f0fdfa",
    textPrimary: "#0f172a",
    textSecondary: "#475569",
  },

  whatsapp: {
    number: "526183716204",   // ⚠ Número del consultorio
    message: "Hola, quiero agendar una cita.",
  },

  contact: {
    phone: "+52 618 371 6204",  // ⚠ Teléfono del consultorio
    email: "",
    address: "Durango, Durango, México",
    street: "",
    city: "Durango",
    region: "Durango",
    hours: "Lunes a Viernes: 10:00 – 14:00 y 16:00 – 20:00 | Sábado: 10:00 – 14:00",
    formspreeId: "",
  },

  maps: { embedQuery: "Durango, Durango, México", zoom: 14 },
  social: { facebook: "", instagram: "", tiktok: "", twitter: "", linkedin: "", youtube: "" },
  seo: { siteUrl: "", ogImage: "", schemaType: "Dentist" },

  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Tratamientos", href: "#servicios" },
    { label: "Consultorio", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
  ],
  navCta: { text: "Agendar cita", whatsapp: "Hola, quiero agendar una cita." },

  pages: {
    index: ["hero", "services", "whyUs", "about", "team", "testimonials", "gallery", "contact", "cta"],
  },

  hero: {
    subtitle: "/ Consultorio dental · Durango, Dgo.",
    title: "TU SONRISA,\nEN [BUENAS MANOS]",
    text: "Atención dental para toda la familia. Agenda tu cita por WhatsApp en menos de un minuto.",
    features: [
      { icon: "toothbrush", text: "Limpieza y prevención" },
      { icon: "sparkles", text: "Estética dental" },
      { icon: "smile", text: "Ortodoncia" },
      { icon: "message-circle", text: "Citas por WhatsApp" },
    ],
    buttons: [
      { text: "Agendar cita por WhatsApp →", whatsapp: "Hola, quiero agendar una cita." },
      { text: "Ver tratamientos", href: "#servicios", style: "outline" },
    ],
    media: null,
  },

  stats: { tagline: "", circleText: "", items: [] },

  services: {
    subtitle: "Tratamientos",
    title: "Cuidamos tu [salud dental]",
    text: "Precios de referencia. El costo final se confirma en tu valoración.",
    href: "#servicios",
    items: [
      { icon: "toothbrush", title: "Limpieza dental", price: "", description: "Eliminamos sarro y manchas para prevenir caries y problemas de encías." },
      { icon: "shield-check", title: "Resinas", price: "", description: "Restauraciones del color de tu diente para reparar caries o fracturas." },
      { icon: "smile", title: "Ortodoncia", price: "Valoración", description: "Brackets y alineadores para corregir la posición de tus dientes." },
      { icon: "sparkles", title: "Blanqueamiento", price: "", description: "Dientes más blancos con un tratamiento seguro en consultorio." },
      { icon: "stethoscope", title: "Extracciones", price: "", description: "Extracciones simples y de muelas del juicio con atención cuidadosa." },
      { icon: "baby", title: "Odontopediatría", price: "", description: "Atención amable para que los niños pierdan el miedo al dentista." },
    ],
  },

  whyUs: {
    subtitle: "¿Por qué con nosotros?",
    title: "Tu visita, [sin complicaciones]",
    items: [
      { icon: "message-circle", title: "Citas por WhatsApp", description: "Escríbenos y te confirmamos horario sin llamadas." },
      { icon: "alarm-clock", title: "Recordatorio de cita", description: "Te avisamos un día antes para que no se te pase." },
      { icon: "credit-card", title: "Formas de pago", description: "Efectivo, tarjeta y transferencia." },
      { icon: "map-pin", title: "En Durango", description: "Fácil de llegar, con estacionamiento cerca." },
    ],
  },

  about: {
    title: "Nuestro [consultorio]",
    history: "Cuenta aquí la historia del consultorio: desde cuándo atienden, la formación del doctor o doctora y cómo es la experiencia del paciente.",
    mission: "",
    vision: "",
    values: ["Atención sin dolor", "Higiene y esterilización", "Precios claros"],
    image: null,
  },

  // Doctores reales, con cédula profesional en "role". Vacío = no se muestra.
  team: { subtitle: "Especialistas", title: "Quién te [atiende]", items: [] },

  // Reseñas reales copiadas de Google. Vacío = no se muestra.
  testimonials: { subtitle: "Opiniones", title: "Lo que dicen nuestros [pacientes]", items: [] },

  gallery: { subtitle: "Consultorio", title: "Conoce nuestras [instalaciones]", items: [] },

  contactSection: {
    subtitle: "Citas",
    title: "Agenda tu [cita]",
    formTitle: "Solicita tu cita",
    formText: "Escribe tu nombre y el tratamiento que te interesa. Se abrirá WhatsApp con tu mensaje listo.",
  },

  cta: {
    title: "¿Hace cuánto no vas al dentista?",
    text: "Se recomienda una limpieza cada 6 meses. Agenda la tuya hoy.",
    button: { text: "Agendar limpieza →", whatsapp: "Hola, quiero agendar una limpieza." },
  },

  cookies: null,
  footerCredit: "Sitio web por HOWL",
};
