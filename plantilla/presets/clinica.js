/**
 * PRESET: CLÍNICA O CONSULTORIO MÉDICO
 * Para usarlo con un cliente: nuevo-cliente.ps1 -Giro clinica (lo copia como config.js).
 * ⚠ Cambia nombre, WhatsApp, teléfono, dirección, especialidades y pon demo: false.
 */
window.CONFIG = {
  demo: "Sitio de demostración para clínicas · Hecho por HOWL",

  business: {
    name: "Clínica Vida",
    tagline: "Clínica médica en Durango",
    description: "Clínica médica en Durango: consulta general, especialidades y estudios. Agenda tu cita por WhatsApp.",
    logo: "",
    homeHref: "#inicio",
  },

  theme: {
    primaryColor: "#1d4ed8",
    primaryLight: "#93c5fd",
    primaryDark: "#1e3a8a",
    accentColor: "#10b981",
    gradientStart: "#3b82f6",
    gradientEnd: "#1d4ed8",
    surfaceColor: "#eff6ff",
    textPrimary: "#0f172a",
    textSecondary: "#475569",
  },

  whatsapp: {
    number: "526183716204",   // ⚠ Número de la clínica
    message: "Hola, quiero agendar una consulta.",
  },

  contact: {
    phone: "+52 618 371 6204",  // ⚠ Teléfono de la clínica
    email: "",
    address: "Durango, Durango, México",
    street: "",
    city: "Durango",
    region: "Durango",
    hours: "Lunes a Viernes: 8:00 – 20:00 | Sábado: 9:00 – 14:00",
    formspreeId: "",
  },

  maps: { embedQuery: "Durango, Durango, México", zoom: 14 },
  social: { facebook: "", instagram: "", tiktok: "", twitter: "", linkedin: "", youtube: "" },
  seo: { siteUrl: "", ogImage: "", schemaType: "MedicalClinic" },

  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Especialidades", href: "#servicios" },
    { label: "La clínica", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
  ],
  navCta: { text: "Agendar consulta", whatsapp: "Hola, quiero agendar una consulta." },

  pages: {
    index: ["hero", "services", "whyUs", "about", "team", "testimonials", "gallery", "contact", "cta"],
  },

  hero: {
    subtitle: "/ Clínica médica · Durango, Dgo.",
    title: "ATENCIÓN MÉDICA\nCERCANA Y\n[A TIEMPO]",
    text: "Consulta general y especialidades en un solo lugar. Agenda por WhatsApp, sin filas ni llamadas.",
    features: [
      { icon: "stethoscope", text: "Consulta general" },
      { icon: "users", text: "Especialistas" },
      { icon: "flask-conical", text: "Estudios" },
      { icon: "message-circle", text: "Citas por WhatsApp" },
    ],
    buttons: [
      { text: "Agendar consulta →", whatsapp: "Hola, quiero agendar una consulta." },
      { text: "Ver especialidades", href: "#servicios", style: "outline" },
    ],
    media: null,
  },

  stats: { tagline: "", circleText: "", items: [] },

  services: {
    subtitle: "Especialidades",
    title: "Cuidamos tu [salud]",
    text: "Pregunta por disponibilidad y costos por WhatsApp.",
    href: "#servicios",
    items: [
      { icon: "stethoscope", title: "Medicina general", price: "", description: "Consulta, diagnóstico y seguimiento para toda la familia." },
      { icon: "baby", title: "Pediatría", price: "", description: "Control de niño sano, vacunas y enfermedades de la infancia." },
      { icon: "heart-pulse", title: "Ginecología", price: "", description: "Revisión, control prenatal y salud de la mujer." },
      { icon: "apple", title: "Nutrición", price: "", description: "Planes de alimentación para bajar de peso o controlar enfermedades." },
      { icon: "flask-conical", title: "Laboratorio", price: "", description: "Toma de muestras y estudios de rutina." },
      { icon: "brain", title: "Psicología", price: "", description: "Terapia individual, de pareja y familiar." },
    ],
  },

  whyUs: {
    subtitle: "¿Por qué con nosotros?",
    title: "Tu consulta, [sin complicaciones]",
    items: [
      { icon: "message-circle", title: "Citas por WhatsApp", description: "Agenda, cambia o cancela tu cita con un mensaje." },
      { icon: "alarm-clock", title: "Recordatorios", description: "Te avisamos un día antes de tu consulta." },
      { icon: "hospital", title: "Todo en un lugar", description: "Consulta, especialistas y estudios en la misma clínica." },
      { icon: "map-pin", title: "En Durango", description: "Ubicación accesible y horario amplio." },
    ],
  },

  about: {
    title: "Nuestra [clínica]",
    history: "Cuenta aquí la historia de la clínica: desde cuándo atienden, qué especialidades ofrecen y qué la hace diferente.",
    mission: "",
    vision: "",
    values: ["Trato humano", "Atención puntual", "Información clara"],
    image: null,
  },

  // Médicos reales, con especialidad y cédula en "role". Vacío = no se muestra.
  team: { subtitle: "Médicos", title: "Nuestros [especialistas]", items: [] },

  // Reseñas reales copiadas de Google. Vacío = no se muestra.
  testimonials: { subtitle: "Opiniones", title: "Lo que dicen nuestros [pacientes]", items: [] },

  gallery: { subtitle: "Instalaciones", title: "Conoce la [clínica]", items: [] },

  contactSection: {
    subtitle: "Citas",
    title: "Agenda tu [consulta]",
    formTitle: "Solicita tu consulta",
    formText: "Escribe tu nombre y la especialidad que buscas. Se abrirá WhatsApp con tu mensaje listo.",
  },

  cta: {
    title: "¿Necesitas una consulta?",
    text: "Escríbenos por WhatsApp y te damos el primer horario disponible.",
    button: { text: "Agendar por WhatsApp →", whatsapp: "Hola, quiero agendar una consulta." },
  },

  cookies: null,
  footerCredit: "Sitio web por HOWL",
};
