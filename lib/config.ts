// =============================================================================
// Configuración del sitio - EIFFEL BELLEZA INTEGRAL
// =============================================================================

export const siteConfig = {
  // === INFORMACIÓN BÁSICA ===
  name: "Eiffel Belleza Integral",
  specialty: "estetica" as const,
  tagline: "Tu belleza, nuestra pasión",
  description: "Centro de estética y belleza integral en Alcázar de San Juan. Tratamientos faciales, corporales, depilación, manicura y pedicura.",

  // === CONTACTO ===
  phone: "645 95 90 70",
  phoneClean: "+34645959070",
  whatsapp: "+34645959070",
  email: "eiffelbelleza@gmail.com",
  address: {
    street: "Calle Gral. Benavent García, 10",
    city: "Alcázar de San Juan",
    postalCode: "13600",
    province: "Ciudad Real",
    country: "España",
    full: "Calle Gral. Benavent García, 10, 13600 Alcázar de San Juan, Ciudad Real"
  },
  coordinates: {
    lat: 39.3903,
    lng: -3.2087
  },
  googleMapsUrl: "https://maps.google.com/?q=Eiffel+Belleza+Integral+Alcazar+de+San+Juan",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3085.5!2d-3.2087!3d39.3903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDIzJzI1LjEiTiAzwrAxMiczMS4zIlc!5e0!3m2!1ses!2ses!4v1234567890",

  // === HORARIOS ===
  schedule: {
    weekdays: "9:30 - 14:00 / 16:00 - 19:30",
    saturday: "9:30 - 14:00",
    sunday: "Cerrado"
  },

  // === REDES SOCIALES ===
  social: {
    instagram: "https://www.instagram.com/eiffelbelleza/",
    facebook: "https://www.facebook.com/p/Eiffel-Belleza-Integral-100069610604052/",
    linkedin: "",
    youtube: ""
  },

  // === SEO ===
  seo: {
    title: "Eiffel Belleza Integral | Centro de Estética en Alcázar de San Juan",
    description: "Centro de estética y belleza integral en Alcázar de San Juan, Ciudad Real. Tratamientos faciales, corporales, depilación, manicura y pedicura.",
    keywords: [
      "centro estética alcázar de san juan",
      "belleza alcázar",
      "tratamientos faciales ciudad real",
      "depilación alcázar de san juan",
      "manicura pedicura alcázar",
      "estética ciudad real"
    ],
    ogImage: "/2025-05-28.webp",
    url: "https://eiffel-belleza-integral.vercel.app"
  },

  // === COLORES ===
  colors: {
    primary: "#f472b6",
    secondary: "#fcd34d",
    accent: "#1f2937",
    background: "#fffbeb",
    text: "#1f2937",
    muted: "#9ca3af"
  },

  // === INTEGRACIONES ===
  calcom: {
    username: "eiffel-belleza",
    eventSlug: "consulta-valoracion",
  },

  analytics: {
    gaId: "",
  },

  // === CHATBOT ===
  chatbot: {
    welcomeMessage: "¡Hola! Bienvenida a Eiffel Belleza Integral. ¿En qué puedo ayudarte?",
    quickReplies: [
      "Ver tratamientos",
      "Horarios y ubicación",
      "Reservar cita"
    ]
  },

  // === WHATSAPP ===
  whatsappMessage: "Hola, me gustaría información sobre vuestros tratamientos.",
}

// === SERVICIOS (genéricos de estética) ===
export const services = [
  {
    id: "facial",
    title: "Tratamientos Faciales",
    description: "Tratamientos faciales personalizados.",
    icon: "Sparkles",
    features: []
  },
  {
    id: "depilacion",
    title: "Depilación",
    description: "Depilación profesional.",
    icon: "Zap",
    features: []
  },
  {
    id: "manicura",
    title: "Manicura",
    description: "Manicura profesional.",
    icon: "Brush",
    features: []
  },
  {
    id: "pedicura",
    title: "Pedicura",
    description: "Pedicura completa.",
    icon: "Footprints",
    features: []
  }
]

// === EQUIPO (vacío - no hay datos reales) ===
export const team: { id: string; name: string; role: string; specialties: string[]; bio: string; image: string }[] = []

// === TESTIMONIOS (vacío - no hay datos reales) ===
export const testimonials: { id: number; name: string; role: string; content: string; rating: number; image: string }[] = []

// === PREGUNTAS FRECUENTES (básicas) ===
export const faqs = [
  {
    question: "¿Necesito pedir cita previa?",
    answer: "Sí, recomendamos pedir cita previa. Puedes llamarnos al 645 95 90 70 o escribirnos por WhatsApp."
  },
  {
    question: "¿Cuál es vuestro horario?",
    answer: "Lunes a viernes de 9:30 a 14:00 y de 16:00 a 19:30. Sábados de 9:30 a 14:00."
  }
]

// === ESTADÍSTICAS (vacío - no hay datos reales) ===
export const stats: { value: number; suffix: string; label: string }[] = []

// === PRECIOS (vacío - no hay datos reales) ===
export const pricing = {
  firstConsultation: 0,
  facialBasic: 0,
  laserSession: 0,
  bonos: []
}

// === GALERÍA (vacío) ===
export const beforeAfterGallery: { id: number; treatment: string; before: string; after: string; description: string }[] = []

export type SiteConfig = typeof siteConfig
export type Service = typeof services[0]
export type TeamMember = typeof team[0]
export type Testimonial = typeof testimonials[0]
export type FAQ = typeof faqs[0]
