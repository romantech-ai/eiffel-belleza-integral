# Bellissima Estética - Demo Troncal

## Tipo de Proyecto
Demo troncal de web para centros de estética. Parte del sistema RomanTech de captación de clientes.

## Stack
- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 3.4
- Framer Motion + GSAP
- OpenAI API (chatbot)
- Cal.com (reservas)

## Paleta de Colores Estética (Luxury/Premium)

```css
--primary: #f472b6;    /* Pink 400 - Rosa gold */
--secondary: #fcd34d;  /* Amber 300 - Dorado */
--accent: #1f2937;     /* Gray 800 - Negro elegante */
```

## Características Específicas

- **Galería Antes/Después**: Componente específico para mostrar resultados
- **Promociones**: Sección destacada de ofertas
- **Bonos de tratamiento**: Sistema de precios con bonos

## Personalización Rápida

**Editar `lib/config.ts` con datos del cliente:**

1. Nombre del centro
2. Teléfono y WhatsApp
3. Dirección
4. Colores (extraer del logo)
5. Tratamientos específicos

## Servicios Típicos Estética

- Tratamientos faciales antiedad
- Depilación láser
- Tratamientos corporales
- Medicina estética
- Manicura/Pedicura
- Masajes y bienestar

## Comandos

```bash
npm run dev      # Desarrollo local
npm run build    # Build de producción
npm run start    # Servidor de producción
```

## Variables de Entorno

```env
OPENAI_API_KEY=sk-...   # Para el chatbot
```
