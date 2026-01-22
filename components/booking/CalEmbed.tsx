'use client'

import { useEffect } from 'react'
import { siteConfig } from '@/lib/config'

interface CalEmbedProps {
  calLink?: string
  className?: string
}

export function CalEmbed({ calLink, className = '' }: CalEmbedProps) {
  const defaultCalLink = `${siteConfig.calcom.username}/${siteConfig.calcom.eventSlug}`
  const link = calLink || defaultCalLink

  useEffect(() => {
    // Cargar el script de Cal.com
    const script = document.createElement('script')
    script.src = 'https://app.cal.com/embed/embed.js'
    script.async = true
    document.body.appendChild(script)

    script.onload = () => {
      // @ts-ignore
      if (window.Cal) {
        // @ts-ignore
        window.Cal('init', { origin: 'https://cal.com' })
        // @ts-ignore
        window.Cal('ui', {
          styles: { branding: { brandColor: siteConfig.colors.primary } },
          hideEventTypeDetails: false,
          layout: 'month_view'
        })
      }
    }

    return () => {
      // Cleanup
      const existingScript = document.querySelector('script[src="https://app.cal.com/embed/embed.js"]')
      if (existingScript) {
        existingScript.remove()
      }
    }
  }, [])

  return (
    <div className={`cal-embed-container ${className}`}>
      <div
        data-cal-link={link}
        data-cal-config='{"layout":"month_view"}'
        style={{ width: '100%', height: '100%', overflow: 'scroll' }}
      />
    </div>
  )
}

// Componente alternativo: botón que abre Cal.com en modal
export function CalButton({
  children,
  calLink,
  className = ''
}: {
  children: React.ReactNode
  calLink?: string
  className?: string
}) {
  const defaultCalLink = `${siteConfig.calcom.username}/${siteConfig.calcom.eventSlug}`
  const link = calLink || defaultCalLink

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://app.cal.com/embed/embed.js'
    script.async = true
    document.body.appendChild(script)

    script.onload = () => {
      // @ts-ignore
      if (window.Cal) {
        // @ts-ignore
        window.Cal('init', { origin: 'https://cal.com' })
      }
    }

    return () => {
      const existingScript = document.querySelector('script[src="https://app.cal.com/embed/embed.js"]')
      if (existingScript) {
        existingScript.remove()
      }
    }
  }, [])

  return (
    <button
      data-cal-link={link}
      data-cal-config='{"layout":"month_view"}'
      className={className}
    >
      {children}
    </button>
  )
}
