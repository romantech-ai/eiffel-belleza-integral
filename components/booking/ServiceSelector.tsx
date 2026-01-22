'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { services } from '@/lib/config'
import { Check, ChevronRight } from 'lucide-react'

interface ServiceSelectorProps {
  onSelect: (serviceId: string) => void
  selectedService?: string
}

export function ServiceSelector({ onSelect, selectedService }: ServiceSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {services.map((service, index) => (
        <motion.button
          key={service.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => onSelect(service.id)}
          className={`
            relative p-4 rounded-xl border-2 text-left transition-all duration-200
            ${selectedService === service.id
              ? 'border-primary bg-primary/5 shadow-lg'
              : 'border-gray-200 hover:border-primary/50 hover:bg-gray-50'
            }
          `}
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">{service.title}</h3>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                {service.description}
              </p>
            </div>
            {selectedService === service.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center"
              >
                <Check className="w-4 h-4 text-white" />
              </motion.div>
            )}
          </div>

          {/* Features preview */}
          <div className="mt-3 flex flex-wrap gap-1">
            {service.features.slice(0, 2).map((feature) => (
              <span
                key={feature}
                className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full"
              >
                {feature}
              </span>
            ))}
            {service.features.length > 2 && (
              <span className="text-xs px-2 py-0.5 text-gray-400">
                +{service.features.length - 2} más
              </span>
            )}
          </div>
        </motion.button>
      ))}
    </div>
  )
}

// Versión compacta para el chatbot
export function ServiceSelectorCompact({
  onSelect
}: {
  onSelect: (serviceId: string) => void
}) {
  return (
    <div className="space-y-2">
      {services.slice(0, 4).map((service) => (
        <button
          key={service.id}
          onClick={() => onSelect(service.id)}
          className="w-full flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors text-left"
        >
          <span className="text-sm font-medium text-gray-700">{service.title}</span>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>
      ))}
    </div>
  )
}
