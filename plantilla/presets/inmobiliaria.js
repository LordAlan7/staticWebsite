/**
 * PRESET: INMOBILIARIA
 * Para usarlo con un cliente: nuevo-cliente.ps1 -Giro inmobiliaria (lo copia como config.js).
 * ⚠ Cambia nombre, WhatsApp, teléfono, dirección y pon demo: false.
 */
window.CONFIG = {
  demo: "Sitio de demostración para inmobiliarias · Hecho por HOWL",

  business: {
    name: "Casa Durango",
    tagline: "Inmobiliaria en Durango",
    description: "Casas y terrenos en venta y renta en Durango. Te acompañamos desde la búsqueda hasta la firma.",
    logo: "",
    homeHref: "#inicio",
  },

  theme: {
    primaryColor: "#166534",
    primaryLight: "#fcd34d",
    primaryDark: "#14291c",
    accentColor: "#ca8a04",
    gradientStart: "#1f5132",
    gradientEnd: "#14291c",
    surfaceColor: "#f7f5ef",
    textPrimary: "#1c1917",
    textSecondary: "#57534e",
  },

  whatsapp: {
    number: "526183716204",   // ⚠ Número de la inmobiliaria
    message: "Hola, busco una propiedad y me gustaría más información.",
  },

  contact: {
    phone: "+52 618 371 6204",  // ⚠ Teléfono de la inmobiliaria
    email: "",
    address: "Durango, Durango, México",
    street: "",
    city: "Durango",
    region: "Durango",
    hours: "Lunes a Viernes: 9:00 – 19:00 | Sábado: 10:00 – 14:00",
    formspreeId: "",
  },

  maps: { embedQuery: "Durango, Durango, México", zoom: 13 },
  social: { facebook: "", instagram: "", tiktok: "", twitter: "", linkedin: "", youtube: "" },
  seo: { siteUrl: "", ogImage: "", schemaType: "RealEstateAgent" },

  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
  ],
  navCta: { text: "Contactar asesor", whatsapp: "Hola, quiero hablar con un asesor." },

  pages: {
    index: ["hero", "services", "whyUs", "gallery", "about", "team", "testimonials", "contact", "cta"],
  },

  hero: {
    subtitle: "/ Venta y renta · Durango, Dgo.",
    title: "ENCUENTRA\nTU PRÓXIMO\n[HOGAR]",
    text: "Casas, departamentos y terrenos en Durango. Dinos qué buscas y te mandamos opciones por WhatsApp.",
    features: [
      { icon: "house", text: "Casas en venta" },
      { icon: "key-round", text: "Rentas" },
      { icon: "trees", text: "Terrenos" },
      { icon: "message-circle", text: "Asesoría por WhatsApp" },
    ],
    buttons: [
      { text: "Busco una propiedad →", whatsapp: "Hola, busco una propiedad. Me interesa: (compra / renta), zona: , presupuesto: " },
      { text: "Quiero vender mi casa", whatsapp: "Hola, quiero vender mi propiedad.", style: "outline" },
    ],
    media: null,
  },

  stats: { tagline: "", circleText: "", items: [] },

  services: {
    subtitle: "Servicios",
    title: "Te acompañamos en [cada paso]",
    href: "#servicios",
    items: [
      { icon: "house", title: "Compra", price: "", description: "Te ayudamos a encontrar la casa ideal según tu presupuesto y zona." },
      { icon: "key-round", title: "Renta", price: "", description: "Opciones de renta verificadas, con contrato claro." },
      { icon: "megaphone", title: "Vende tu propiedad", price: "", description: "Fotografía, publicación y atención de interesados por ti." },
      { icon: "landmark", title: "Créditos", price: "", description: "Te orientamos con INFONAVIT, FOVISSSTE y crédito bancario." },
      { icon: "file-text", title: "Trámites", price: "", description: "Acompañamiento en escrituras, avalúos y firma." },
      { icon: "ruler", title: "Valuación", price: "", description: "Te decimos cuánto vale tu propiedad en el mercado actual." },
    ],
  },

  whyUs: {
    subtitle: "¿Por qué con nosotros?",
    title: "Comprar o rentar, [sin vueltas]",
    items: [
      { icon: "message-circle", title: "Respuesta inmediata", description: "Te mandamos fotos, precio y requisitos por WhatsApp." },
      { icon: "calendar", title: "Visitas a tu horario", description: "Agenda la visita cuando te quede mejor." },
      { icon: "search", title: "Opciones a tu medida", description: "Solo te enviamos lo que se ajusta a lo que buscas." },
      { icon: "map-pin", title: "Conocemos Durango", description: "Te orientamos sobre zonas, servicios y plusvalía." },
    ],
  },

  // Propiedades: { src: "assets/casa1.jpg", alt: "Casa en venta, 3 recámaras, Fracc. ___" }
  gallery: { subtitle: "Propiedades", title: "Propiedades [destacadas]", items: [] },

  about: {
    title: "Sobre [nosotros]",
    history: "Cuenta aquí la historia de la inmobiliaria: desde cuándo operan, en qué zonas se especializan y cómo trabajan con cada cliente.",
    mission: "",
    vision: "",
    values: ["Transparencia", "Acompañamiento", "Conocimiento local"],
    image: null,
  },

  // Asesores reales. Vacío = no se muestra.
  team: { subtitle: "Asesores", title: "Tu [asesor]", items: [] },

  // Reseñas reales copiadas de Google. Vacío = no se muestra.
  testimonials: { subtitle: "Opiniones", title: "Lo que dicen nuestros [clientes]", items: [] },

  contactSection: {
    subtitle: "Contacto",
    title: "¿Qué estás [buscando]?",
    formTitle: "Cuéntanos qué buscas",
    formText: "Escribe si compras o rentas, la zona y tu presupuesto. Se abrirá WhatsApp con tu mensaje listo.",
  },

  cta: {
    title: "¿Quieres vender o rentar tu propiedad?",
    text: "Nos encargamos de publicarla y atender a los interesados.",
    button: { text: "Hablar con un asesor →", whatsapp: "Hola, quiero vender o rentar mi propiedad." },
  },

  cookies: null,
  footerCredit: "Sitio web por HOWL",
};
