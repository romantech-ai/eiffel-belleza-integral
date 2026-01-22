'use client'
import { motion } from 'framer-motion'

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: 'Tratamientos Faciales',
    description: 'Hidratacion profunda, limpieza facial, peeling quimico y tratamientos antiedad con tecnologia de ultima generacion.',
    price: 'Desde 65€',
    features: ['Hidrafacial', 'Radiofrecuencia', 'Dermapen', 'Peeling'],
    popular: true,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Tratamientos Corporales',
    description: 'Moldea tu figura con nuestros tratamientos reductores, reafirmantes y anticelulitis de maxima eficacia.',
    price: 'Desde 80€',
    features: ['Presoterapia', 'Cavitacion', 'Criolipólisis', 'Mesoterapia'],
    popular: false,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Depilacion Laser',
    description: 'Depilacion laser de diodo de ultima generacion. Resultados permanentes, sin dolor y apta para todo tipo de piel.',
    price: 'Desde 35€',
    features: ['Diodo 810nm', 'Sin dolor', 'Todo tipo de piel', 'Permanente'],
    popular: false,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'Manicura y Pedicura',
    description: 'Esmaltado permanente, unas de gel, nail art y tratamientos de spa para manos y pies. Lucete impecable.',
    price: 'Desde 25€',
    features: ['Semipermanente', 'Gel', 'Nail art', 'Spa pies'],
    popular: false,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    title: 'Cejas y Pestanas',
    description: 'Lifting de pestanas, extension de pestanas pelo a pelo, microblading y diseno de cejas personalizado.',
    price: 'Desde 30€',
    features: ['Lifting', 'Extensiones', 'Microblading', 'Laminado'],
    popular: false,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'Bronceado Spray',
    description: 'Bronceado organico sin sol, de larga duracion y aspecto natural. Ideal para eventos especiales.',
    price: 'Desde 35€',
    features: ['Organico', 'Natural', 'Larga duracion', 'Sin manchas'],
    popular: false,
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-600 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 bg-pink-500 rounded-full" />
            Nuestros Servicios
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            Tratamientos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-amber-500">
              exclusivos
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Descubre nuestra amplia gama de servicios de belleza y bienestar
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-pink-200 shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
                {/* Popular badge */}
                {service.popular && (
                  <div className="absolute -top-3 right-6 px-4 py-1 bg-gradient-to-r from-pink-500 to-amber-500 text-white text-xs font-bold rounded-full shadow-lg">
                    Popular
                  </div>
                )}

                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-pink-50 rounded-2xl flex items-center justify-center text-pink-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-medium rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                  <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-pink-500">
                    {service.price}
                  </span>
                  <motion.a
                    href="#contacto"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 bg-gray-900 text-white rounded-full text-sm font-semibold hover:bg-pink-600 transition-colors"
                  >
                    Reservar
                  </motion.a>
                </div>

                {/* Hover gradient border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
