'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from '@/components/shared/Navbar'
import { Footer } from '@/components/shared/Footer'
import { ServiceSelector } from '@/components/booking/ServiceSelector'
import { CalEmbed } from '@/components/booking/CalEmbed'
import { WhatsAppBooking } from '@/components/booking/WhatsAppBooking'
import { siteConfig, services } from '@/lib/config'
import { ArrowLeft, Calendar, MessageCircle, Phone, CheckCircle } from 'lucide-react'
import Link from 'next/link'

type BookingStep = 'service' | 'method' | 'calendar' | 'confirmation'

export default function ReservarPage() {
  const [step, setStep] = useState<BookingStep>('service')
  const [selectedService, setSelectedService] = useState<string>('')
  const [bookingMethod, setBookingMethod] = useState<'calendar' | 'whatsapp' | 'phone'>()

  const selectedServiceData = services.find(s => s.id === selectedService)

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId)
    setStep('method')
  }

  const handleMethodSelect = (method: 'calendar' | 'whatsapp' | 'phone') => {
    setBookingMethod(method)
    if (method === 'calendar') {
      setStep('calendar')
    }
    // WhatsApp y phone se manejan con links externos
  }

  const handleBack = () => {
    if (step === 'method') setStep('service')
    if (step === 'calendar') setStep('method')
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Reserva tu cita
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Selecciona el servicio que necesitas y elige tu método preferido de reserva.
              Te confirmaremos en menos de 24 horas.
            </p>
          </motion.div>

          {/* Progress indicator */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {['service', 'method', 'calendar'].map((s, i) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    step === s || (i === 0 && step !== 'service') || (i === 1 && step === 'calendar')
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {i + 1}
                </div>
                {i < 2 && (
                  <div className={`w-12 h-0.5 ${
                    (i === 0 && step !== 'service') || (i === 1 && step === 'calendar')
                      ? 'bg-primary'
                      : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Back button */}
          {step !== 'service' && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver
            </motion.button>
          )}

          <AnimatePresence mode="wait">
            {/* Step 1: Select Service */}
            {step === 'service' && (
              <motion.div
                key="service"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  ¿Qué servicio necesitas?
                </h2>
                <ServiceSelector
                  onSelect={handleServiceSelect}
                  selectedService={selectedService}
                />
              </motion.div>
            )}

            {/* Step 2: Select Method */}
            {step === 'method' && selectedServiceData && (
              <motion.div
                key="method"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                {/* Selected service summary */}
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6">
                  <div className="flex items-center gap-2 text-primary">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">{selectedServiceData.title}</span>
                  </div>
                </div>

                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  ¿Cómo prefieres reservar?
                </h2>

                <div className="grid gap-4 sm:grid-cols-3">
                  {/* Calendar option */}
                  <button
                    onClick={() => handleMethodSelect('calendar')}
                    className="p-6 rounded-xl border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all text-center group"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">Calendario online</h3>
                    <p className="text-sm text-gray-500">Elige fecha y hora directamente</p>
                  </button>

                  {/* WhatsApp option */}
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent(`Hola, me gustaría solicitar una cita para ${selectedServiceData.title}. ¿Tienen disponibilidad?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-6 rounded-xl border-2 border-gray-200 hover:border-[#25D366] hover:bg-[#25D366]/5 transition-all text-center group"
                  >
                    <div className="w-12 h-12 bg-[#25D366]/10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-[#25D366]/20 transition-colors">
                      <MessageCircle className="w-6 h-6 text-[#25D366]" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">WhatsApp</h3>
                    <p className="text-sm text-gray-500">Chatea con nosotros</p>
                  </a>

                  {/* Phone option */}
                  <a
                    href={`tel:${siteConfig.phoneClean}`}
                    className="p-6 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-center group"
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
                      <Phone className="w-6 h-6 text-blue-500" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">Llamar</h3>
                    <p className="text-sm text-gray-500">{siteConfig.phone}</p>
                  </a>
                </div>
              </motion.div>
            )}

            {/* Step 3: Calendar */}
            {step === 'calendar' && (
              <motion.div
                key="calendar"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Selecciona fecha y hora
                </h2>

                {/* Cal.com embed */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden" style={{ minHeight: '600px' }}>
                  <CalEmbed />
                </div>

                <p className="text-center text-sm text-gray-500 mt-4">
                  ¿Problemas para reservar?{' '}
                  <a href={`tel:${siteConfig.phoneClean}`} className="text-primary hover:underline">
                    Llámanos al {siteConfig.phone}
                  </a>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center"
          >
            <p className="text-gray-500 text-sm">
              ¿Tienes dudas? Contáctanos en{' '}
              <a href={`tel:${siteConfig.phoneClean}`} className="text-primary hover:underline">
                {siteConfig.phone}
              </a>
              {' '}o por{' '}
              <a
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\+/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#25D366] hover:underline"
              >
                WhatsApp
              </a>
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  )
}
