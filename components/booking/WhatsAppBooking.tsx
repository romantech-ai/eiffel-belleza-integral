'use client'

import { MessageCircle } from 'lucide-react'
import { siteConfig, services } from '@/lib/config'

interface WhatsAppBookingProps {
  serviceId?: string
  className?: string
}

export function WhatsAppBooking({ serviceId, className = '' }: WhatsAppBookingProps) {
  const service = serviceId
    ? services.find(s => s.id === serviceId)
    : null

  const message = service
    ? `Hola, me gustaría solicitar una cita para ${service.title}. ¿Tienen disponibilidad?`
    : siteConfig.whatsappMessage

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center justify-center gap-2
        bg-[#25D366] text-white font-semibold
        px-6 py-3 rounded-xl
        hover:bg-[#20BD5A] transition-colors
        ${className}
      `}
    >
      <MessageCircle className="w-5 h-5" />
      Reservar por WhatsApp
    </a>
  )
}

// Genera mensaje estructurado con toda la información
export function generateWhatsAppBookingUrl(params: {
  service?: string
  name?: string
  phone?: string
  preferredDate?: string
  preferredTime?: string
  message?: string
}) {
  const lines = [
    '¡Hola! Me gustaría solicitar una cita.',
    '',
    params.service && `*Servicio:* ${params.service}`,
    params.name && `*Nombre:* ${params.name}`,
    params.phone && `*Teléfono:* ${params.phone}`,
    params.preferredDate && `*Fecha preferida:* ${params.preferredDate}`,
    params.preferredTime && `*Hora preferida:* ${params.preferredTime}`,
    params.message && `*Comentarios:* ${params.message}`,
    '',
    'Gracias.'
  ].filter(Boolean).join('\n')

  return `https://wa.me/${siteConfig.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent(lines)}`
}
