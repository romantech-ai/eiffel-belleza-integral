'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect } from 'react'
import { useInView, useCounter } from '@/lib/hooks'

function AnimatedStat({
  end,
  suffix = '',
  label,
  duration = 2000
}: {
  end: number
  suffix?: string
  label: string
  duration?: number
}) {
  const { ref, isInView } = useInView(0.5)
  const { count, startAnimation } = useCounter(end, duration)

  useEffect(() => {
    if (isInView) startAnimation()
  }, [isInView, startAnimation])

  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl lg:text-5xl font-black text-white tabular-nums">
        {count}{suffix}
      </p>
      <p className="text-pink-200 mt-2 font-medium">{label}</p>
    </div>
  )
}

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Productos premium',
    description: 'Solo trabajamos con marcas lideres en estetica.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Horarios flexibles',
    description: 'Adaptamos las citas a tu ritmo de vida.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: 'Tecnologia avanzada',
    description: 'Equipamiento de ultima generacion.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Atencion personalizada',
    description: 'Cada tratamiento es unico, como tu.',
  },
]

export function About() {
  return (
    <section id="nosotros" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-12 grid-rows-6 gap-4 h-[500px] lg:h-[600px]">
              {/* Main image - Tratamiento facial */}
              <div className="col-span-8 row-span-4 rounded-3xl overflow-hidden shadow-2xl relative">
                <Image
                  src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=85"
                  alt="Tratamiento facial en cabina de lujo"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              {/* Secondary image - Productos */}
              <div className="col-span-4 row-span-3 rounded-2xl overflow-hidden shadow-xl relative">
                <Image
                  src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&q=85"
                  alt="Productos de estetica premium"
                  fill
                  className="object-cover"
                  sizes="20vw"
                />
              </div>

              {/* Bottom left - Manicura */}
              <div className="col-span-5 row-span-2 rounded-2xl overflow-hidden shadow-xl relative">
                <Image
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=85"
                  alt="Manicura profesional"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>

              {/* Bottom right - Interior salon */}
              <div className="col-span-7 row-span-3 rounded-2xl overflow-hidden shadow-xl relative">
                <Image
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=85"
                  alt="Interior moderno del salon de belleza"
                  fill
                  className="object-cover"
                  sizes="30vw"
                />
              </div>
            </div>

            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 z-10"
            >
              <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-5 rounded-2xl shadow-2xl shadow-pink-500/40">
                <p className="text-4xl font-black">12+</p>
                <p className="text-pink-100 text-sm font-medium">anos exp.</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-600 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-pink-500 rounded-full" />
              Sobre Bellissima
            </span>

            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight tracking-tight">
              Tu espacio de{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-amber-500">
                belleza y relax
              </span>
            </h2>

            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Desde 2012, Bellissima ha sido el refugio de belleza preferido de Madrid.
              Nuestro equipo de esteticistas certificadas combina experiencia, pasion y las
              tecnicas mas innovadoras para realzar tu belleza natural y ofrecerte una
              experiencia unica de bienestar.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group flex gap-4 p-4 rounded-2xl hover:bg-pink-50/50 transition-colors"
                >
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center flex-shrink-0 text-pink-600 group-hover:bg-pink-500 group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-500 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 relative rounded-3xl overflow-hidden"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-pink-500 to-amber-500" />

          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative p-10 lg:p-14">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              <AnimatedStat end={2000} suffix="+" label="Clientas felices" duration={2000} />
              <AnimatedStat end={12} suffix="+" label="Anos de experiencia" duration={1500} />
              <AnimatedStat end={98} suffix="%" label="Satisfaccion" duration={1800} />
              <AnimatedStat end={50} suffix="+" label="Tratamientos" duration={1200} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
