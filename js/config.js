/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL DEL SITIO WEB
 *  Modifica este archivo para personalizar el sitio para tu negocio.
 * ============================================================
 */

const CONFIG = {

  /* ── Información general del negocio ── */
  business: {
    name: "HOWL",
    tagline: "Soluciones Profesionales · Resultados Excepcionales",
    description: "Páginas web y atención automática por WhatsApp para negocios de Durango.",
    logo: "assets/images/logoHowl.png",
    year: 2026,
  },

  /* ── Colores del tema (se inyectan como CSS custom properties) ── */
  theme: {
    primaryColor: "#0369a1",      // Azul principal
    primaryLight: "#38bdf8",      // Azul claro
    primaryDark: "#0c4a6e",       // Azul oscuro
    accentColor: "#06b6d4",       // Cyan acento
    gradientStart: "#0ea5e9",     // Gradiente inicio
    gradientEnd: "#0369a1",       // Gradiente fin
    surfaceColor: "#f0f9ff",      // Fondo claro
    textPrimary: "#0f172a",       // Texto principal
    textSecondary: "#475569",     // Texto secundario
    white: "#ffffff",
  },

  /* ── WhatsApp ── */
  whatsapp: {
    number: "526183716204",       // Número con código de país, sin + ni espacios
    message: "Hola, vi su sitio web y me gustaría obtener más información sobre sus servicios.",
  },

  /* ── Google Maps ── */
  maps: {
    embedQuery: "Durango, Durango, México",
    zoom: 15,
  },

  /* ── Redes sociales ── */
  social: {
    facebook: "",       // Pega aquí tus enlaces reales; vacío = se oculta
    instagram: "",
    tiktok: "",
    twitter: "",      // Dejar vacío para ocultar
    linkedin: "",
    youtube: "",
  },

  /* ── Contacto ── */
  contact: {
    email: "morealan07@gmail.com",
    phone: "+52 618 371 6204",
    address: "Durango, Durango, México",
    hours: "Lunes a Viernes: 9:00 – 18:00 | Sábado: 10:00 – 14:00",
    formspreeId: "xjkvqzlp",     // ID de Formspree para el formulario
  },

  /* ── Navegación ── */
  navigation: [
    { label: "Inicio", href: "index.html", id: "nav-home" },
    { label: "Servicios", href: "servicios.html", id: "nav-services" },
    { label: "Nosotros", href: "nosotros.html", id: "nav-about" },
    { label: "Contacto", href: "contacto.html", id: "nav-contact" },
  ],

  /* ── Hero (Página de Inicio) ── */
  hero: {
    subtitle: "/ Servicios Profesionales · Calidad Garantizada",
    title: "IMPULSAMOS\nTU NEGOCIO\nAL ÉXITO",
    cta: { text: "Explorar Servicios", href: "#servicios-preview", icon: "→" },
  },

  /* ── Estadísticas ── (solo datos reales; vacío = la sección no se muestra) */
  stats: [],

  /* ── Servicios ── */
  services: [
    {
      icon: "📊",
      title: "Consultoría Estratégica",
      description: "Analizamos tu negocio y diseñamos estrategias personalizadas para maximizar tu crecimiento y rentabilidad.",
      details: "Nuestro equipo de expertos realiza un diagnóstico completo de tu negocio, identificando oportunidades de mejora y diseñando un plan de acción adaptado a tus objetivos específicos.",
      price: "Desde $2,500 MXN",
    },
    {
      icon: "🎨",
      title: "Diseño y Branding",
      description: "Creamos identidades visuales únicas que conectan con tu audiencia y posicionan tu marca.",
      details: "Desarrollamos desde logotipos y papelería hasta manuales de marca completos, asegurando coherencia visual en todos los puntos de contacto con tus clientes.",
      price: "Desde $3,000 MXN",
    },
    {
      icon: "💻",
      title: "Desarrollo Web",
      description: "Sitios web modernos, rápidos y optimizados para convertir visitantes en clientes.",
      details: "Diseñamos y desarrollamos sitios web responsivos, optimizados para SEO y con las mejores prácticas de rendimiento y accesibilidad.",
      price: "Desde $5,000 MXN",
    },
    {
      icon: "📱",
      title: "Marketing Digital",
      description: "Campañas efectivas en redes sociales y motores de búsqueda para aumentar tu alcance.",
      details: "Gestionamos tus campañas de publicidad digital en Google Ads, Facebook Ads e Instagram, optimizando tu inversión para obtener el máximo retorno.",
      price: "Desde $4,000 MXN",
    },
    {
      icon: "📸",
      title: "Fotografía Profesional",
      description: "Imágenes de alta calidad para tu negocio, productos y redes sociales.",
      details: "Sesiones fotográficas profesionales para productos, instalaciones, equipo de trabajo y contenido para redes sociales.",
      price: "Desde $1,800 MXN",
    },
    {
      icon: "🔧",
      title: "Soporte Técnico",
      description: "Mantenimiento y soporte continuo para que tu presencia digital funcione sin interrupciones.",
      details: "Ofrecemos planes de mantenimiento mensual que incluyen actualizaciones, respaldos, monitoreo de seguridad y soporte prioritario.",
      price: "Desde $1,500 MXN/mes",
    },
  ],

  /* ── Por qué elegirnos ── */
  whyUs: [
    { icon: "⚡", title: "Rapidez", description: "Entregamos resultados en tiempo récord sin comprometer la calidad." },
    { icon: "🏆", title: "Calidad Premium", description: "Cada proyecto refleja nuestro compromiso con la excelencia y los detalles." },
    { icon: "💰", title: "Precio Justo", description: "Soluciones accesibles para pequeños negocios con presupuesto inteligente." },
    { icon: "🤝", title: "Trato Personal", description: "Acompañamiento cercano en cada paso del proceso para tu total satisfacción." },
  ],

  /* ── Testimonios ── (solo reseñas reales; vacío = la sección no se muestra)
     Formato: { name: "Nombre", role: "Negocio", text: "Reseña", rating: 5 } */
  testimonials: [],

  /* ── Galería de fotos ── */
  gallery: [
    { src: "assets/images/gallery/desistemSS.PNG", alt: "Proyecto Desistem" },
    { src: "assets/images/gallery/humoRosaSS.PNG", alt: "Proyecto Humo Rosa" },
    { src: "assets/images/gallery/staticWebSS.PNG", alt: "Proyecto Static Web" },
    { src: "assets/images/gallery/tokyoSushiSS.PNG", alt: "Proyecto Tokyo Sushi" },
  ],

  /* ── Nosotros ── */
  about: {
    history: "HOWL es un proyecto nuevo de Durango que ayuda a negocios locales a tener presencia digital: páginas web profesionales, perfil de Google y atención por WhatsApp. Trabajamos de cerca con cada cliente, con soporte en español y por WhatsApp.",
    mission: "Empoderar a los pequeños negocios con herramientas digitales de primer nivel, haciéndolas accesibles y efectivas para impulsar su crecimiento sostenible.",
    vision: "Ser el socio estratégico preferido de los emprendedores, reconocidos por nuestra calidad, innovación y el impacto positivo en cada negocio que acompañamos.",
    team: [],   // Vacío = la sección de equipo no se muestra
    values: [
      "Innovación Constante",
      "Compromiso con el Cliente",
      "Integridad y Transparencia",
      "Excelencia en cada Detalle",
    ],
  },

  /* ── Cookie banner ── */
  cookies: {
    message: "Utilizamos cookies para mejorar tu experiencia en nuestro sitio web.",
    acceptText: "Aceptar",
    rejectText: "Rechazar",
  },

  /* ── SEO ── */
  seo: {
    siteUrl: "https://lordalan7.github.io/staticWebsite/",
    ogImage: "assets/images/howlLogo2.jpeg",
    keywords: "servicios profesionales, consultoría, diseño web, marketing digital, pequeños negocios",
  },
};
