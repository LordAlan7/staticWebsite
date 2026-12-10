/**
 * ============================================================
 *  CONFIGURACIÓN DEL SITIO DE HOWL
 *  Este sitio usa el mismo motor que la plantilla de clientes (carpeta plantilla/).
 *  Formato de textos: [resaltado]  *cursiva*  \n = salto de línea
 *  Guía completa de opciones: README.md
 * ============================================================
 */
window.CONFIG = {

  /* ── Negocio ── */
  business: {
    name: "HOWL",
    tagline: "Páginas web y WhatsApp para negocios de Durango",
    description: "Páginas web y atención automática por WhatsApp para negocios de Durango.",
    logo: "assets/images/logoHowl.png",   // Vacío = muestra el nombre como texto
  },

  /* ── Colores (se aplican como variables CSS) ── */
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

  /* ── WhatsApp ── */
  whatsapp: {
    number: "526183716204",       // Código de país + número, sin + ni espacios
    message: "Hola, vi su sitio web y me gustaría obtener más información sobre sus servicios.",
  },

  /* ── Contacto ── */
  contact: {
    email: "morealan07@gmail.com",
    phone: "+52 618 371 6204",
    address: "Durango, Durango, México",
    city: "Durango",              // Para Google (datos estructurados)
    region: "Durango",
    hours: "Lunes a Viernes: 9:00 – 18:00 | Sábado: 10:00 – 14:00",
    formspreeId: "xjkvqzlp",      // Vacío = el formulario envía por WhatsApp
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
    { label: "Servicios", href: "servicios.html" },
    { label: "Nosotros", href: "nosotros.html" },
    { label: "Contacto", href: "contacto.html" },
  ],
  navCta: { text: "Contáctanos", href: "contacto.html" },

  /* ════════════════════════════════════════════
     PÁGINAS: qué secciones lleva cada una y en qué orden.
     Quitar una sección de la lista = desaparece del sitio.
     Una sección puede llevar textos propios: { type: "cta", title: "..." }
     Tipos: hero, stats, services, servicesDetail, whyUs, testimonials,
            gallery, about, team, contact, cta, pageHero
     ════════════════════════════════════════════ */
  pages: {
    index: ["hero", "stats", "services", "whyUs", "testimonials", "gallery", "cta"],
    servicios: [
      { type: "pageHero", subtitle: "Lo que hacemos", title: "Nuestros [Servicios]", text: "Soluciones integrales diseñadas para llevar tu negocio al siguiente nivel." },
      "servicesDetail",
      { type: "cta", title: "¿Interesado en algún servicio?", text: "Escríbenos y te mandamos una cotización sin compromiso.",
        button: { text: "Solicitar Cotización →", whatsapp: "Hola, me interesa una cotización" } },
    ],
    nosotros: [
      { type: "pageHero", subtitle: "Conócenos", title: "Sobre [Nosotros]", text: "Conoce quiénes somos y cómo trabajamos." },
      "about",
      "team",
      { type: "cta", title: "¿Quieres ser parte de nuestra historia?", text: "Contáctanos y construyamos juntos el éxito de tu negocio.",
        button: { text: "Hablemos →", href: "contacto.html", style: "outline" } },
    ],
    contacto: [
      { type: "pageHero", subtitle: "Hablemos", title: "Ponte en [Contacto]", text: "Estamos listos para escucharte y ayudarte a lograr tus objetivos." },
      { type: "contact", formText: "Completa el formulario y te responderemos en menos de 24 horas." },
    ],
  },

  /* ════════════════════════════════════════════
     CONTENIDO DE CADA SECCIÓN
     ════════════════════════════════════════════ */
  hero: {
    subtitle: "/ Diseño Web · Para Negocios Locales",
    title: "DESARROLLO DE\nPÁGINAS WEB\nPARA TU NEGOCIO",
    features: ["✦ Diseño web profesional", "📱 Optimizado para celular", "💬 Botón directo a WhatsApp", "⚡ Entrega rápida"],
    buttons: [
      { text: "Solicitar página web →", whatsapp: "Hola, quiero solicitar una página web" },
      { text: "Explorar Servicios", href: "#servicios", style: "outline" },
    ],
    media: { type: "video", src: "assets/videos/light_under_water.mp4" },
  },

  // Solo datos reales. Sin items = solo se muestra la frase.
  stats: {
    circleText: "Inicia el camino",
    tagline: "Negocios que *respiran confianza, estilo y resultados,* donde cada detalle refleja excelencia.",
    items: [],   // Ejemplo: { value: "10+", label: "Sitios entregados" }
  },

  services: {
    subtitle: "Nuestros Servicios",
    title: "Soluciones [Integrales]",
    text: "Ofrecemos un portafolio completo de servicios diseñados para impulsar cada aspecto de tu negocio.",
    href: "servicios.html",       // A dónde llevan los servicios del pie de página
    button: { text: "Ver todos los servicios →", href: "servicios.html" },
    items: [
      { icon: "📊", title: "Consultoría Estratégica", price: "Desde $2,500 MXN",
        description: "Analizamos tu negocio y diseñamos estrategias personalizadas para maximizar tu crecimiento y rentabilidad.",
        details: "Nuestro equipo de expertos realiza un diagnóstico completo de tu negocio, identificando oportunidades de mejora y diseñando un plan de acción adaptado a tus objetivos específicos." },
      { icon: "🎨", title: "Diseño y Branding", price: "Desde $3,000 MXN",
        description: "Creamos identidades visuales únicas que conectan con tu audiencia y posicionan tu marca.",
        details: "Desarrollamos desde logotipos y papelería hasta manuales de marca completos, asegurando coherencia visual en todos los puntos de contacto con tus clientes." },
      { icon: "💻", title: "Desarrollo Web", price: "Desde $5,000 MXN",
        description: "Sitios web modernos, rápidos y optimizados para convertir visitantes en clientes.",
        details: "Diseñamos y desarrollamos sitios web responsivos, optimizados para SEO y con las mejores prácticas de rendimiento y accesibilidad." },
      { icon: "📱", title: "Marketing Digital", price: "Desde $4,000 MXN",
        description: "Campañas efectivas en redes sociales y motores de búsqueda para aumentar tu alcance.",
        details: "Gestionamos tus campañas de publicidad digital en Google Ads, Facebook Ads e Instagram, optimizando tu inversión para obtener el máximo retorno." },
      { icon: "📸", title: "Fotografía Profesional", price: "Desde $1,800 MXN",
        description: "Imágenes de alta calidad para tu negocio, productos y redes sociales.",
        details: "Sesiones fotográficas profesionales para productos, instalaciones, equipo de trabajo y contenido para redes sociales." },
      { icon: "🔧", title: "Soporte Técnico", price: "Desde $1,500 MXN/mes",
        description: "Mantenimiento y soporte continuo para que tu presencia digital funcione sin interrupciones.",
        details: "Ofrecemos planes de mantenimiento mensual que incluyen actualizaciones, respaldos, monitoreo de seguridad y soporte prioritario." },
    ],
  },

  whyUs: {
    subtitle: "¿Por Qué Elegirnos?",
    title: "La Diferencia [HOWL]",
    text: "Nos distinguimos por nuestro compromiso con la excelencia y la satisfacción total de nuestros clientes.",
    items: [
      { icon: "⚡", title: "Rapidez", description: "Entregamos resultados en tiempo récord sin comprometer la calidad." },
      { icon: "🏆", title: "Calidad Premium", description: "Cada proyecto refleja nuestro compromiso con la excelencia y los detalles." },
      { icon: "💰", title: "Precio Justo", description: "Soluciones accesibles para pequeños negocios con presupuesto inteligente." },
      { icon: "🤝", title: "Trato Personal", description: "Acompañamiento cercano en cada paso del proceso para tu total satisfacción." },
    ],
  },

  // Solo reseñas reales. Vacío = la sección no se muestra.
  testimonials: {
    subtitle: "Testimonios",
    title: "Lo que Dicen Nuestros Clientes",
    text: "La confianza de nuestros clientes es nuestro mayor activo.",
    items: [],   // Ejemplo: { name: "Nombre", role: "Negocio", text: "Reseña", rating: 5 }
  },

  gallery: {
    subtitle: "Galería",
    title: "Nuestro [Trabajo]",
    text: "Una muestra visual de los proyectos y experiencias que nos definen.",
    items: [
      { src: "assets/images/gallery/desistemSS.PNG", alt: "Proyecto Desistem" },
      { src: "assets/images/gallery/humoRosaSS.PNG", alt: "Proyecto Humo Rosa" },
      { src: "assets/images/gallery/staticWebSS.PNG", alt: "Proyecto Static Web" },
      { src: "assets/images/gallery/tokyoSushiSS.PNG", alt: "Proyecto Tokyo Sushi" },
    ],
  },

  about: {
    title: "Nuestra [Historia]",
    history: "HOWL es un proyecto nuevo de Durango que ayuda a negocios locales a tener presencia digital: páginas web profesionales, perfil de Google y atención por WhatsApp. Trabajamos de cerca con cada cliente, con soporte en español y por WhatsApp.",
    mission: "Empoderar a los pequeños negocios con herramientas digitales de primer nivel, haciéndolas accesibles y efectivas para impulsar su crecimiento sostenible.",
    vision: "Ser el socio estratégico preferido de los emprendedores, reconocidos por nuestra calidad, innovación y el impacto positivo en cada negocio que acompañamos.",
    values: ["Innovación Constante", "Compromiso con el Cliente", "Integridad y Transparencia", "Excelencia en cada Detalle"],
    image: { src: "assets/images/howlLogo2.jpeg", alt: "Logo de HOWL" },
  },

  // Vacío = la sección no se muestra. Ejemplo: { name: "Nombre", role: "Puesto", photo: "assets/images/foto.jpg" }
  team: {
    subtitle: "Nuestro Equipo",
    title: "Las Personas Detrás del [Éxito]",
    items: [],
  },

  cta: {
    title: "¿Listo para tener tu Página Web?",
    text: "Solicita tu página web profesional hoy. Diseño moderno, optimizado para celular y con entrega rápida.",
    button: { text: "Solicitar más información →", whatsapp: "Hola, quiero solicitar una página web" },
  },

  /* ── Banner de cookies (null = no se muestra) ── */
  cookies: {
    message: "Utilizamos cookies para mejorar tu experiencia en nuestro sitio web.",
    acceptText: "Aceptar",
    rejectText: "Rechazar",
  },

  footerCredit: "Diseñado con ❤️ para tu negocio",
};
