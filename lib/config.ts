// =============================================================================
// Configuración del sitio - EDITAR ESTE ARCHIVO PARA PERSONALIZAR
// =============================================================================

export const siteConfig = {
  // === INFORMACIÓN BÁSICA ===
  name: "Bellissima Estética",
  specialty: "estetica" as const,
  tagline: "Tu belleza, nuestra pasión",
  description: "Centro de estética avanzada en Barcelona. Tratamientos faciales, corporales, láser, depilación definitiva y medicina estética. Tecnología de última generación.",

  // === CONTACTO ===
  phone: "+34 933 123 456",
  phoneClean: "+34933123456",
  whatsapp: "+34628123456",
  email: "info@bellissima-estetica.es",
  address: {
    street: "Passeig de Gràcia 85, Local 2",
    city: "Barcelona",
    postalCode: "08008",
    province: "Barcelona",
    country: "España",
    full: "Passeig de Gràcia 85, Local 2, 08008 Barcelona"
  },
  coordinates: {
    lat: 41.3954,
    lng: 2.1632
  },
  googleMapsUrl: "https://maps.google.com/?q=Bellissima+Estetica+Barcelona",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.123!2d2.1632!3d41.3954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDIzJzQzLjQiTiAywrA5JzQ3LjUiRQ!5e0!3m2!1ses!2ses!4v1234567890",

  // === HORARIOS ===
  schedule: {
    weekdays: "10:00 - 20:00",
    saturday: "10:00 - 14:00",
    sunday: "Cerrado"
  },

  // === REDES SOCIALES ===
  social: {
    instagram: "https://instagram.com/bellissimaestetica",
    facebook: "https://facebook.com/bellissimaestetica",
    linkedin: "",
    youtube: "https://youtube.com/@bellissimaestetica"
  },

  // === SEO ===
  seo: {
    title: "Bellissima Estética | Barcelona - Centro de Belleza Premium",
    description: "Centro de estética avanzada en Barcelona. Tratamientos faciales, corporales, láser, depilación definitiva y medicina estética. Tecnología de última generación.",
    keywords: [
      "centro estética barcelona",
      "tratamientos faciales barcelona",
      "depilación láser barcelona",
      "medicina estética",
      "rejuvenecimiento facial",
      "tratamientos corporales"
    ],
    ogImage: "/og-image.jpg",
    url: "https://bellissima-estetica.es"
  },

  // === COLORES (Estética: Luxury/Premium) ===
  colors: {
    primary: "#f472b6",    // Pink 400 - Rosa gold
    secondary: "#fcd34d",  // Amber 300 - Dorado
    accent: "#1f2937",     // Gray 800 - Negro elegante
    background: "#fffbeb", // Amber 50 - Crema cálido
    text: "#1f2937",       // Gray 800
    muted: "#9ca3af"       // Gray 400
  },

  // === INTEGRACIONES ===
  calcom: {
    username: "bellissima-estetica",
    eventSlug: "consulta-valoracion",
  },

  analytics: {
    gaId: "",
  },

  // === CHATBOT ===
  chatbot: {
    welcomeMessage: "¡Hola! Bienvenida a Bellissima Estética. ¿En qué tratamiento de belleza puedo ayudarte?",
    quickReplies: [
      "Ver tratamientos faciales",
      "Quiero depilación láser",
      "Consultar promociones",
      "Reservar cita de valoración"
    ]
  },

  // === WHATSAPP ===
  whatsappMessage: "Hola, me gustaría información sobre vuestros tratamientos de estética.",
}

// === SERVICIOS ===
export const services = [
  {
    id: "facial-antiedad",
    title: "Tratamientos Faciales Antiedad",
    description: "Rejuvenecimiento facial con tecnología de última generación. Radiofrecuencia, HIFU, mesoterapia y peelings profesionales.",
    icon: "Sparkles",
    features: ["Radiofrecuencia", "HIFU", "Mesoterapia", "Peelings"]
  },
  {
    id: "depilacion-laser",
    title: "Depilación Láser",
    description: "Depilación definitiva con láser de diodo de última generación. Resultados desde la primera sesión, sin dolor.",
    icon: "Zap",
    features: ["Láser diodo", "Todas las zonas", "Sin dolor", "Resultados rápidos"]
  },
  {
    id: "tratamientos-corporales",
    title: "Tratamientos Corporales",
    description: "Moldea tu figura con nuestros tratamientos de presoterapia, cavitación, criolipólisis y mesoterapia corporal.",
    icon: "Activity",
    features: ["Presoterapia", "Cavitación", "Criolipólisis", "Reductores"]
  },
  {
    id: "medicina-estetica",
    title: "Medicina Estética",
    description: "Tratamientos médico-estéticos: bótox, ácido hialurónico, hilos tensores y vitaminas faciales.",
    icon: "Syringe",
    features: ["Bótox", "Ácido hialurónico", "Hilos tensores", "Vitaminas"]
  },
  {
    id: "manicura-pedicura",
    title: "Manicura y Pedicura",
    description: "Manicura y pedicura profesional con esmaltado semipermanente, diseños de uñas y tratamientos especiales.",
    icon: "Brush",
    features: ["Semipermanente", "Nail art", "Spa pies", "Hidratación"]
  },
  {
    id: "masajes-bienestar",
    title: "Masajes y Bienestar",
    description: "Masajes relajantes, descontracturantes, drenaje linfático y tratamientos de spa para tu bienestar total.",
    icon: "Flower2",
    features: ["Relajante", "Descontracturante", "Drenaje", "Spa"]
  }
]

// === EQUIPO ===
export const team = [
  {
    id: "sofia-martin",
    name: "Sofía Martín",
    role: "Directora y Esteticista Senior",
    specialties: ["Tratamientos faciales", "Medicina estética"],
    bio: "Fundadora de Bellissima con más de 15 años de experiencia. Especialista en tratamientos faciales antiedad y medicina estética no invasiva.",
    image: "/images/team/sofia-martin.jpg"
  },
  {
    id: "alba-rodriguez",
    name: "Alba Rodríguez",
    role: "Especialista Láser",
    specialties: ["Depilación láser", "Tratamientos corporales"],
    bio: "Técnico especialista en tecnología láser con certificación internacional. Experta en depilación definitiva y tratamientos corporales avanzados.",
    image: "/images/team/alba-rodriguez.jpg"
  },
  {
    id: "lucia-fernandez",
    name: "Lucía Fernández",
    role: "Esteticista",
    specialties: ["Manicura", "Tratamientos de spa"],
    bio: "Especialista en nail art y tratamientos de spa. Formación continua en las últimas tendencias de uñas y bienestar.",
    image: "/images/team/lucia-fernandez.jpg"
  }
]

// === TESTIMONIOS ===
export const testimonials = [
  {
    id: 1,
    name: "Patricia G.",
    role: "Tratamiento facial",
    content: "Increíbles resultados con el tratamiento de radiofrecuencia. Mi piel se ve 10 años más joven. Sofía es una profesional excepcional.",
    rating: 5,
    image: "/images/testimonials/patricia.jpg"
  },
  {
    id: 2,
    name: "Marina L.",
    role: "Depilación láser",
    content: "Por fin me olvidé de la cuchilla. Después de 6 sesiones mi piel está completamente lisa. El láser de Alba no duele nada.",
    rating: 5,
    image: "/images/testimonials/marina.jpg"
  },
  {
    id: 3,
    name: "Isabel T.",
    role: "Tratamiento corporal",
    content: "Los tratamientos corporales de Bellissima son increíbles. He perdido 2 tallas combinando cavitación y presoterapia. ¡Muy recomendable!",
    rating: 5,
    image: "/images/testimonials/isabel.jpg"
  },
  {
    id: 4,
    name: "Andrea M.",
    role: "Cliente habitual",
    content: "Mi centro de confianza desde hace 3 años. Siempre salgo encantada. El ambiente es precioso y el trato es exquisito.",
    rating: 5,
    image: "/images/testimonials/andrea.jpg"
  }
]

// === PREGUNTAS FRECUENTES ===
export const faqs = [
  {
    question: "¿Cuántas sesiones de láser necesito?",
    answer: "Depende de cada persona y zona, pero normalmente entre 6-8 sesiones espaciadas cada 4-6 semanas. En la consulta gratuita valoraremos tu caso específico."
  },
  {
    question: "¿Los tratamientos faciales tienen efectos secundarios?",
    answer: "Nuestros tratamientos son no invasivos y seguros. Puede haber un leve enrojecimiento temporal que desaparece en pocas horas. Te informaremos de todo antes de cada tratamiento."
  },
  {
    question: "¿Ofrecéis financiación?",
    answer: "Sí, ofrecemos financiación sin intereses en bonos y tratamientos de larga duración. Consulta las opciones disponibles con nuestro equipo."
  },
  {
    question: "¿Puedo combinar tratamientos?",
    answer: "Por supuesto. De hecho, muchos tratamientos se potencian al combinarlos. Diseñaremos un plan personalizado para tus objetivos."
  },
  {
    question: "¿Tienen promociones especiales?",
    answer: "Sí, tenemos promociones mensuales y descuentos en bonos. Síguenos en Instagram o suscríbete a nuestra newsletter para estar al día."
  },
  {
    question: "¿La primera consulta es gratuita?",
    answer: "Sí, ofrecemos una primera consulta de valoración gratuita y sin compromiso donde analizaremos tus necesidades y te recomendaremos el mejor tratamiento."
  }
]

// === ESTADÍSTICAS ===
export const stats = [
  { value: 15, suffix: "+", label: "Años de experiencia" },
  { value: 8000, suffix: "+", label: "Clientas satisfechas" },
  { value: 99, suffix: "%", label: "Satisfacción" },
  { value: 4.9, suffix: "", label: "Valoración Google" }
]

// === PRECIOS ORIENTATIVOS ===
export const pricing = {
  firstConsultation: 0, // Gratuita
  facialBasic: 45,
  laserSession: 35,
  bonos: [
    { name: "Bono Láser 6 sesiones", price: 180, savings: 30 },
    { name: "Bono Facial 5 sesiones", price: 200, savings: 25 }
  ]
}

// === GALERÍA ANTES/DESPUÉS (específico de estética) ===
export const beforeAfterGallery = [
  {
    id: 1,
    treatment: "Rejuvenecimiento facial",
    before: "/images/gallery/facial-before-1.jpg",
    after: "/images/gallery/facial-after-1.jpg",
    description: "Tratamiento completo de radiofrecuencia facial"
  },
  {
    id: 2,
    treatment: "Reducción corporal",
    before: "/images/gallery/body-before-1.jpg",
    after: "/images/gallery/body-after-1.jpg",
    description: "6 sesiones de cavitación + presoterapia"
  }
]

export type SiteConfig = typeof siteConfig
export type Service = typeof services[0]
export type TeamMember = typeof team[0]
export type Testimonial = typeof testimonials[0]
export type FAQ = typeof faqs[0]
