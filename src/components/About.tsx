import { Shield, Award, Users, Clock } from 'lucide-react'
import { ABOUT_PARAGRAPHS, getWhatsAppUrl } from '../data/config'

const highlights = [
  { icon: Shield, label: 'Equipe Certificada' },
  { icon: Award, label: 'Tecnologia Avançada' },
  { icon: Users, label: 'Atendimento Humanizado' },
  { icon: Clock, label: 'Agilidade no Diagnóstico' },
]

export function About() {
  return (
    <section id="sobre" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-primary-50 text-primary-500 text-sm font-medium rounded-full mb-4">
              Sobre a Clínica
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Comprometidos com o seu{' '}
              <span className="text-primary-500">bem-estar</span>
            </h2>

            <div className="space-y-4">
              {ABOUT_PARAGRAPHS.map((p, i) => (
                <p key={i} className="text-gray-600 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={getWhatsAppUrl('Olá! Gostaria de saber mais sobre a clínica ortopédica.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Conheça nossa equipe
              </a>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <div
                  key={h.label}
                  className="animate-scale-in bg-gray-50 rounded-2xl p-6 text-center"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl mb-3">
                    <h.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <p className="text-sm font-medium text-gray-900">{h.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-primary-50 rounded-2xl p-6 border border-primary-100">
              <div className="aspect-[4/3] bg-primary-100 rounded-xl flex items-center justify-center">
                <span className="text-primary-400 text-sm">[Foto da equipe / clínica]</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
