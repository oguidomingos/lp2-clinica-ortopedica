import { Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/config'

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-primary-50 text-primary-500 text-sm font-medium rounded-full mb-4">
            Depoimentos
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            O que Nossos Pacientes Dizem
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A confiança dos nossos pacientes é o nosso maior reconhecimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="animate-scale-in bg-gray-50 rounded-2xl p-6 border border-gray-100"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-gold-300 text-gold-300" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-600 font-semibold text-sm">
                    {t.name.charAt(1).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-900">{t.name}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 max-w-2xl mx-auto">
          <p className="text-sm text-gray-500 text-center mb-4">
            Espaço para embed de vídeo de depoimento (YouTube)
          </p>
          <div className="aspect-video bg-gray-200 rounded-xl flex items-center justify-center">
            <span className="text-gray-400 text-sm">[Embed de vídeo YouTube]</span>
          </div>
        </div>
      </div>
    </section>
  )
}
