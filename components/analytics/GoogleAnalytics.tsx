'use client'

import Script from 'next/script'
import { siteConfig } from '@/lib/config'

export function GoogleAnalytics() {
  const gaId = siteConfig.analytics.gaId

  // No renderizar si no hay ID configurado
  if (!gaId) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  )
}

// Funciones de tracking para eventos personalizados
export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// Eventos predefinidos para la clínica
export const trackingEvents = {
  // Conversiones principales
  bookingStarted: () => trackEvent('booking_started', 'conversion'),
  bookingCompleted: (service: string) => trackEvent('booking_completed', 'conversion', service),
  whatsappClicked: () => trackEvent('whatsapp_click', 'conversion'),
  phoneClicked: () => trackEvent('phone_click', 'conversion'),

  // Engagement con chatbot
  chatbotOpened: () => trackEvent('chatbot_opened', 'engagement'),
  chatbotMessageSent: () => trackEvent('chatbot_message', 'engagement'),

  // Calculadora
  calculatorStarted: () => trackEvent('calculator_started', 'engagement'),
  calculatorCompleted: () => trackEvent('calculator_completed', 'engagement'),
  calculatorLeadCaptured: () => trackEvent('calculator_lead', 'conversion'),

  // Navegación
  serviceViewed: (service: string) => trackEvent('service_viewed', 'navigation', service),
  teamMemberViewed: (name: string) => trackEvent('team_viewed', 'navigation', name),
  faqExpanded: (question: string) => trackEvent('faq_expanded', 'navigation', question),

  // Formulario
  contactFormStarted: () => trackEvent('form_started', 'engagement'),
  contactFormSubmitted: () => trackEvent('form_submitted', 'conversion'),
}
