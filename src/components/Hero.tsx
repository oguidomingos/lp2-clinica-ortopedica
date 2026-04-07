import { Bone, Syringe, HeartPulse } from 'lucide-react'
import { CLINIC, HERO_DIFFERENTIALS, getWhatsAppUrl } from '../data/config'

const iconMap = {
  Bone,
  Syringe,
  HeartPulse,
} as const

export function Hero() {
  return (
    <section className="relative pt-20 lg:pt-24 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold-300 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-400 rounded-full blur-3xl" />
      </div>

      {/* Medical cross pattern overlay */}
      <div className="absolute inset-0 pattern-medical" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 bg-gold-300/20 border border-gold-300/30 text-gold-200 text-sm font-medium rounded-full mb-2">
              Excelência em Ortopedia
            </span>
            {/* Gold decorative line under badge */}
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-gold-300 to-transparent mx-auto mb-6" />
          </div>

          <h1 className="animate-fade-in-up delay-100 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6">
            Clínica Ortopédica Especializada em{' '}
            <span className="text-gold-300">Alívio da Dor</span> em{' '}
            {CLINIC.city}-{CLINIC.state}
          </h1>

          <p className="animate-fade-in-up delay-200 text-lg sm:text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Diagnóstico preciso, tratamentos intervencionistas e reabilitação completa
            para você voltar a viver sem dor.
          </p>

          <div className="animate-fade-in-up delay-300">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agende pelo WhatsApp
            </a>

            {/* Trust badge pill */}
            <p className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full text-sm text-primary-200">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              +5.000 procedimentos realizados
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {HERO_DIFFERENTIALS.map((d, i) => {
            const Icon = iconMap[d.icon]
            return (
              <div
                key={d.title}
                className={`animate-fade-in-up delay-${(i + 4) * 100} bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center`}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gold-300/20 rounded-lg mb-3">
                  <Icon className="w-6 h-6 text-gold-300" />
                </div>
                <h3 className="font-semibold text-white mb-1">{d.title}</h3>
                <p className="text-sm text-primary-200">{d.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
