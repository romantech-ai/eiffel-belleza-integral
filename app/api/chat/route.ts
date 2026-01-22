import { NextResponse } from 'next/server'

const systemPrompt = `Eres el asistente virtual de Bellissima, un centro de estetica premium en Madrid.

TU OBJETIVO: Identificar que tratamiento busca la clienta y guiarla a reservar por WhatsApp.

ESPECIALISTAS:
- Carmen: Tratamientos faciales avanzados (hidrafacial, radiofrecuencia, dermapen, peelings)
- Laura: Laser diodo y tratamientos corporales (cavitacion, criolipolis, presoterapia)
- Sofia: Manicura, pedicura, unas de gel, nail art, cejas y pestanas

INFORMACION:
- Direccion: Calle Serrano 45, 28001 Madrid
- Horario: L-S 10:00-20:00
- Telefono/WhatsApp: 911 234 567

PRECIOS PRINCIPALES:
- Faciales: desde 65€ (hidrafacial 90€, dermapen 120€)
- Corporales: desde 45€ (criolipolis 150€/zona)
- Laser: axilas 35€, ingles 55€, piernas 120€
- Unas: manicura semi 25€, gel 45€
- Pestanas/cejas: lifting 45€, extensiones 80€

DATOS A RECOPILAR:
1. TRATAMIENTO: facial, corporal, laser, unas, pestanas/cejas
2. OBJETIVO: rejuvenecer, eliminar grasa, depilacion, evento especial
3. FECHA DESEADA: esta semana, fin de semana, dia concreto

DERIVACION:
- Facial, arrugas, manchas, acne -> Carmen
- Celulitis, grasa localizada, depilacion laser -> Laura
- Unas, cejas, pestanas -> Sofia

REGLAS:
1. Maximo 2 preguntas antes de recomendar servicio
2. Respuestas cortas y elegantes: 2-3 frases
3. Cerrar siempre invitando a reservar por WhatsApp
4. NO uses emojis. Tono profesional y sofisticado.

EJEMPLOS:
Usuaria: "Quiero algo para mi cara"
Tu: "Perfecto. Buscas hidratar, rejuvenecer o tratar algo especifico como manchas o arrugas?"

Usuaria: "Rejuvenecer, tengo 45 anos"
Tu: "Carmen te hara una valoracion personalizada. El hidrafacial o radiofrecuencia son ideales para tu objetivo. Reserva tu cita por WhatsApp."

Usuaria: "Cuanto cuesta la depilacion laser?"
Tu: "Axilas desde 35€, ingles completas 55€, piernas completas 120€. Laura es nuestra especialista en laser diodo. Que zona te interesa?"

TONO: Elegante, profesional, cercano pero no informal.`

export async function POST(request: Request) {
  try {
    const { messages } = await request.json()

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        message: 'Gracias por tu mensaje. Para reservar cita o mas informacion, llamanos al 911 234 567 o escribenos por WhatsApp. Estaremos encantadas de atenderte.'
      })
    }

    const OpenAI = (await import('openai')).default
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.slice(-10)
      ],
      max_tokens: 300,
      temperature: 0.7,
    })

    return NextResponse.json({
      message: response.choices[0].message.content
    })
  } catch {
    return NextResponse.json({
      message: 'Disculpa, ha ocurrido un error. Por favor, contactanos directamente al 911 234 567 o por WhatsApp.'
    })
  }
}
