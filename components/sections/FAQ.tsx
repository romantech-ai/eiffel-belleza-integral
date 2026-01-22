'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: '¿Necesito pedir cita previa?',
    answer: 'Sí, recomendamos pedir cita previa para poder atenderte mejor. Puedes llamarnos al 645 95 90 70 o escribirnos por WhatsApp.',
  },
  {
    question: '¿Cuál es vuestro horario?',
    answer: 'Abrimos de lunes a viernes de 9:30 a 14:00 y de 16:00 a 19:30. Los sábados de 9:30 a 14:00.',
  },
  {
    question: '¿Dónde estáis ubicados?',
    answer: 'Estamos en la Calle Gral. Benavent García, 10, en Alcázar de San Juan (Ciudad Real).',
  },
  {
    question: '¿Cómo puedo contactar con vosotros?',
    answer: 'Puedes llamarnos al 645 95 90 70, escribirnos por WhatsApp al mismo número, o enviarnos un email a eiffelbelleza@gmail.com.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 lg:py-32 bg-rose-50/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-700 rounded-full text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
              Preguntas frecuentes
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Resolvemos tus dudas antes de tu primera visita
            </p>
            <p className="text-gray-600">
              ¿No encuentras tu pregunta?{' '}
              <a href="#contacto" className="text-rose-600 font-medium hover:underline">
                Escríbenos
              </a>
            </p>
          </motion.div>

          {/* Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden border border-rose-100/50"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-rose-50/50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0 w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center"
                  >
                    <svg
                      className="w-4 h-4 text-rose-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.span>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
