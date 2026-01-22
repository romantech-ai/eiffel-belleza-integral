'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Calendar, Clock, MapPin, Phone } from 'lucide-react'
import { siteConfig } from '@/lib/config'

interface BookingConfirmationProps {
  serviceName: string
  date?: string
  time?: string
  onClose?: () => void
}

export function BookingConfirmation({
  serviceName,
  date,
  time,
  onClose
}: BookingConfirmationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl p-6 shadow-xl max-w-md mx-auto"
    >
      {/* Success icon */}
      <div className="flex justify-center mb-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center"
        >
          <CheckCircle className="w-10 h-10 text-green-500" />
        </motion.div>
      </div>

      {/* Title */}
      <h2 className="text-2xl font-display font-bold text-center text-gray-900 mb-2">
        ¡Cita Solicitada!
      </h2>
      <p className="text-center text-gray-500 mb-6">
        Hemos recibido tu solicitud de cita. Te confirmaremos en menos de 24 horas.
      </p>

      {/* Details */}
      <div className="bg-gray-50 rounded-xl p-4 space-y-3 mb-6">
        <div className="flex items-center gap-3 text-gray-700">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Calendar className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Servicio</p>
            <p className="font-medium">{serviceName}</p>
          </div>
        </div>

        {date && (
          <div className="flex items-center gap-3 text-gray-700">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Calendar className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Fecha</p>
              <p className="font-medium">{date}</p>
            </div>
          </div>
        )}

        {time && (
          <div className="flex items-center gap-3 text-gray-700">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Hora</p>
              <p className="font-medium">{time}</p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 text-gray-700">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <MapPin className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Ubicación</p>
            <p className="font-medium">{siteConfig.address.full}</p>
          </div>
        </div>
      </div>

      {/* Contact info */}
      <div className="text-center text-sm text-gray-500 mb-6">
        <p>¿Necesitas modificar o cancelar?</p>
        <a
          href={`tel:${siteConfig.phoneClean}`}
          className="inline-flex items-center gap-1 text-primary font-medium mt-1"
        >
          <Phone className="w-4 h-4" />
          {siteConfig.phone}
        </a>
      </div>

      {/* Close button */}
      {onClose && (
        <button
          onClick={onClose}
          className="w-full py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors"
        >
          Entendido
        </button>
      )}
    </motion.div>
  )
}
