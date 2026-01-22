'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calculator, TrendingUp, Users, Euro, ArrowRight, Check } from 'lucide-react'

interface CalculatorInputs {
  monthlyPatients: number
  avgTicket: number
  currentNoShows: number
  hasWebsite: boolean
  hasOnlineBooking: boolean
}

interface CalculatorResults {
  currentRevenue: number
  potentialRevenue: number
  revenueIncrease: number
  savedNoShows: number
  newPatientsMonth: number
  roi: number
}

export function ROICalculator() {
  const [step, setStep] = useState(1)
  const [inputs, setInputs] = useState<CalculatorInputs>({
    monthlyPatients: 100,
    avgTicket: 40,
    currentNoShows: 15,
    hasWebsite: false,
    hasOnlineBooking: false
  })
  const [results, setResults] = useState<CalculatorResults | null>(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const calculateROI = () => {
    // Estimaciones basadas en datos de la industria
    const noShowReduction = inputs.hasOnlineBooking ? 0.3 : 0.5 // 30-50% menos no-shows con recordatorios
    const newPatientIncrease = inputs.hasWebsite ? 0.1 : 0.2 // 10-20% más pacientes con web optimizada
    const conversionImprovement = 0.15 // 15% mejora en conversión con reservas online

    // Cálculos
    const currentRevenue = inputs.monthlyPatients * inputs.avgTicket
    const savedNoShowsCount = Math.round(inputs.currentNoShows * noShowReduction)
    const revenueFromNoShows = savedNoShowsCount * inputs.avgTicket
    const newPatientsFromWeb = Math.round(inputs.monthlyPatients * newPatientIncrease)
    const revenueFromNewPatients = newPatientsFromWeb * inputs.avgTicket

    const potentialRevenue = currentRevenue + revenueFromNoShows + revenueFromNewPatients
    const revenueIncrease = potentialRevenue - currentRevenue

    // ROI considerando coste mensual de 150€
    const monthlyCost = 150
    const roi = ((revenueIncrease - monthlyCost) / monthlyCost) * 100

    setResults({
      currentRevenue,
      potentialRevenue,
      revenueIncrease,
      savedNoShows: savedNoShowsCount,
      newPatientsMonth: newPatientsFromWeb,
      roi: Math.round(roi)
    })
    setStep(3)
  }

  const handleSubmitEmail = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de envío a n8n/CRM
    console.log('Lead captured:', { email, inputs, results })
    setSubmitted(true)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-2xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-cyan-500 p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Calculator className="w-6 h-6" />
          <h2 className="text-xl font-bold">Calculadora de ROI</h2>
        </div>
        <p className="text-white/80 text-sm">
          Descubre cuánto podrías aumentar tus ingresos con una web profesional
        </p>
      </div>

      <div className="p-6">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  step >= s ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step > s ? <Check className="w-4 h-4" /> : s}
              </div>
              {s < 3 && (
                <div className={`w-12 h-0.5 ${step > s ? 'bg-primary' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="font-semibold text-gray-900">Datos de tu clínica</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pacientes al mes (aproximado)
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="500"
                    step="10"
                    value={inputs.monthlyPatients}
                    onChange={(e) => setInputs({ ...inputs, monthlyPatients: Number(e.target.value) })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>20</span>
                    <span className="font-semibold text-primary">{inputs.monthlyPatients}</span>
                    <span>500</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Precio medio por sesión (€)
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    step="5"
                    value={inputs.avgTicket}
                    onChange={(e) => setInputs({ ...inputs, avgTicket: Number(e.target.value) })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>20€</span>
                    <span className="font-semibold text-primary">{inputs.avgTicket}€</span>
                    <span>100€</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Citas perdidas al mes (no-shows)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    step="1"
                    value={inputs.currentNoShows}
                    onChange={(e) => setInputs({ ...inputs, currentNoShows: Number(e.target.value) })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>0</span>
                    <span className="font-semibold text-primary">{inputs.currentNoShows}</span>
                    <span>50</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                Continuar
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Step 2: Current Situation */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="font-semibold text-gray-900">Situación actual</h3>

              <div className="space-y-4">
                <label className="flex items-center gap-3 p-4 border rounded-xl cursor-pointer hover:border-primary transition-colors">
                  <input
                    type="checkbox"
                    checked={inputs.hasWebsite}
                    onChange={(e) => setInputs({ ...inputs, hasWebsite: e.target.checked })}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <div>
                    <span className="font-medium text-gray-900">Tengo página web</span>
                    <p className="text-sm text-gray-500">Web actual funcionando</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border rounded-xl cursor-pointer hover:border-primary transition-colors">
                  <input
                    type="checkbox"
                    checked={inputs.hasOnlineBooking}
                    onChange={(e) => setInputs({ ...inputs, hasOnlineBooking: e.target.checked })}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <div>
                    <span className="font-medium text-gray-900">Tengo reservas online</span>
                    <p className="text-sm text-gray-500">Los pacientes pueden reservar por internet</p>
                  </div>
                </label>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Atrás
                </button>
                <button
                  onClick={calculateROI}
                  className="flex-1 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  Ver resultados
                  <TrendingUp className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Results */}
          {step === 3 && results && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4"
                >
                  <TrendingUp className="w-4 h-4" />
                  Potencial de crecimiento identificado
                </motion.div>
              </div>

              {/* Results cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500 mb-1">Ingresos actuales/mes</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {results.currentRevenue.toLocaleString('es-ES')}€
                  </p>
                </div>
                <div className="bg-primary/10 rounded-xl p-4">
                  <p className="text-sm text-primary mb-1">Ingresos potenciales/mes</p>
                  <p className="text-2xl font-bold text-primary">
                    {results.potentialRevenue.toLocaleString('es-ES')}€
                  </p>
                </div>
              </div>

              {/* Improvement breakdown */}
              <div className="bg-gradient-to-r from-primary/5 to-cyan-50 rounded-xl p-4 space-y-3">
                <h4 className="font-semibold text-gray-900">Mejoras estimadas:</h4>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Nuevos pacientes/mes</p>
                    <p className="font-semibold text-gray-900">+{results.newPatientsMonth}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">No-shows recuperados/mes</p>
                    <p className="font-semibold text-gray-900">+{results.savedNoShows}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <Euro className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Incremento mensual</p>
                    <p className="font-semibold text-green-600">
                      +{results.revenueIncrease.toLocaleString('es-ES')}€
                    </p>
                  </div>
                </div>
              </div>

              {/* ROI highlight */}
              <div className="text-center p-4 bg-primary rounded-xl text-white">
                <p className="text-sm opacity-80 mb-1">ROI estimado</p>
                <p className="text-4xl font-bold">{results.roi}%</p>
                <p className="text-sm opacity-80 mt-1">Retorno de la inversión mensual</p>
              </div>

              {/* Lead capture */}
              {!submitted ? (
                <form onSubmit={handleSubmitEmail} className="space-y-3">
                  <p className="text-sm text-gray-600 text-center">
                    Recibe un informe detallado por email
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@email.com"
                      required
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors"
                    >
                      Enviar
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <Check className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-green-700 font-medium">
                    ¡Gracias! Recibirás el informe en tu email.
                  </p>
                </div>
              )}

              <button
                onClick={() => { setStep(1); setResults(null); setSubmitted(false); }}
                className="w-full py-2 text-gray-500 text-sm hover:text-gray-700"
              >
                Calcular de nuevo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
