'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

const team = [
  {
    name: 'Carmen Rodriguez',
    role: 'Directora',
    specialty: 'Tratamientos faciales avanzados',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=85',
  },
  {
    name: 'Laura Martinez',
    role: 'Esteticista Senior',
    specialty: 'Depilacion laser y corporales',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=85',
  },
  {
    name: 'Sofia Navarro',
    role: 'Especialista',
    specialty: 'Manicura, pedicura y nail art',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&q=85',
  },
]

export function Team() {
  return (
    <section id="equipo" className="py-24 lg:py-32 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 bg-pink-500 rounded-full" />
            Nuestro Equipo
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            Profesionales{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-amber-500">
              apasionadas
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Un equipo de expertas dedicadas a realzar tu belleza
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Circular image */}
                <div className="relative w-40 h-40 mx-auto mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-amber-400 rounded-full opacity-20 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute inset-2 rounded-full overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-pink-600 font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-500 text-sm">{member.specialty}</p>
                </div>

                {/* Hover effect line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-amber-500 rounded-b-3xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-gray-800 transition-colors"
          >
            Reserva con nosotras
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
