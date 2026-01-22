'use client'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef, useEffect, useState, useCallback } from 'react'
import Image from 'next/image'

// ================================================
// HERO EDITORIAL - Bellissima
// Layout split, tipografia luxury, motion elegante
// Theme: Desert Rose
// ================================================

function AnimatedCounter({
  end,
  suffix = '',
  duration = 2500,
  delay = 0
}: {
  end: number
  suffix?: string
  duration?: number
  delay?: number
}) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const startTime = Date.now() + delay
          const animate = () => {
            const now = Date.now()
            if (now < startTime) {
              requestAnimationFrame(animate)
              return
            }
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(2, -10 * progress)
            setCount(Math.floor(eased * end))
            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration, delay, hasAnimated])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

// Hover button con efecto de brillo
function ShineButton({ children, className, href }: {
  children: React.ReactNode
  className?: string
  href: string
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`group relative overflow-hidden ${className}`}
    >
      {children}
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </motion.a>
  )
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.15])
  const imageY = useTransform(smoothProgress, [0, 1], [0, 100])
  const contentOpacity = useTransform(smoothProgress, [0, 0.5], [1, 0])

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as const
      }
    }
  }

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay,
        ease: [0.25, 0.1, 0.25, 1] as const
      }
    })
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #5d2e46 0%, #7d4152 40%, #965266 100%)' }}
    >
      {/* Background con imagen y overlays */}
      <div className="absolute inset-0">
        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="absolute inset-0 origin-center"
        >
          <Image
            src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1920&q=80"
            alt="Eiffel Belleza Integral - Centro de estética"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </motion.div>

        {/* Overlay oscuro para contraste - capa base + gradiente extra */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

        {/* Textura sutil */}
        <div className="noise-overlay mix-blend-soft-light" />

        {/* Elementos decorativos */}
        <div className="absolute inset-0 bg-mesh bg-mesh opacity-10" />
      </div>

      {/* Elemento decorativo flotante */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, 3, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 right-[15%] w-80 h-80 rounded-full bg-primary-400/10 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -2, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-1/3 left-[10%] w-64 h-64 rounded-full bg-clay-400/10 blur-3xl pointer-events-none"
      />

      {/* Contenido Principal */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 min-h-[100svh] flex items-center"
      >
        <div className="container mx-auto px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Columna izquierda - Contenido */}
            <div className="order-2 lg:order-1">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                className="mb-8"
              >
                <span className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500" />
                  </span>
                  <span className="text-white font-body text-sm tracking-wide">
                    Centro de Estética en Alcázar de San Juan
                  </span>
                </span>
              </motion.div>

              {/* Titulo con animacion por palabras */}
              <motion.h1
                variants={titleVariants}
                initial="hidden"
                animate="visible"
                className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] text-white leading-[0.95] mb-8"
              >
                <motion.span variants={letterVariants} className="block">
                  Realza tu
                </motion.span>
                <motion.span
                  variants={letterVariants}
                  className="block text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, #f9a8d4 0%, #fbbf24 50%, #f472b6 100%)' }}
                >
                  belleza natural
                </motion.span>
              </motion.h1>

              {/* Descripcion */}
              <motion.p
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={0.5}
                className="text-lg lg:text-xl text-white/90 mb-10 leading-relaxed max-w-lg font-body"
              >
                Tratamientos faciales y corporales de alta gama.
                Tecnología avanzada y profesionales expertos dedicados
                a realzar tu belleza con resultados excepcionales.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={0.6}
                className="flex flex-wrap gap-4 mb-12"
              >
                <ShineButton
                  href="#contacto"
                  className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-8 py-4 rounded-full font-body font-semibold text-lg shadow-lg shadow-pink-500/30"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Reservar cita
                    <svg
                      className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </ShineButton>

                <motion.a
                  href="https://wa.me/34645959070"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-body font-semibold text-lg hover:bg-white/20 hover:border-white/50 transition-all duration-300"
                >
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </motion.a>
              </motion.div>

            </div>

          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-white/60 text-xs font-body uppercase tracking-[0.2em]">
            Descubre
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      </motion.div>

      {/* Linea decorativa inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    </section>
  )
}
