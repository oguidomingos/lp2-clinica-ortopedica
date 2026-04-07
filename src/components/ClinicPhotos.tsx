import { Armchair, Stethoscope, Syringe, HeartPulse } from 'lucide-react'

const rooms = [
  {
    icon: Armchair,
    name: 'Recepção',
    description: 'Ambiente acolhedor e confortável para sua chegada',
    gradient: 'from-primary-600 to-primary-800',
  },
  {
    icon: Stethoscope,
    name: 'Consultório',
    description: 'Consultório equipado para avaliação completa',
    gradient: 'from-primary-700 to-primary-900',
  },
  {
    icon: Syringe,
    name: 'Sala de Procedimentos',
    description: 'Tecnologia de ponta para tratamentos guiados',
    gradient: 'from-gold-500 to-primary-700',
  },
  {
    icon: HeartPulse,
    name: 'Reabilitação',
    description: 'Espaço dedicado à sua recuperação funcional',
    gradient: 'from-primary-500 to-gold-600',
  },
]

export function ClinicPhotos() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-primary-50 text-primary-500 text-sm font-medium rounded-full mb-4">
            Nossa Estrutura
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Conheça Nossa Clínica
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ambiente moderno e acolhedor, projetado para o seu conforto durante todo o tratamento.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rooms.map((room, i) => {
            const Icon = room.icon
            return (
              <div
                key={room.name}
                className="animate-scale-in group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${room.gradient} p-6 h-48 flex flex-col items-center justify-center text-center cursor-default hover:scale-105 hover:shadow-xl transition-all duration-300`}
                >
                  {/* Pattern overlay */}
                  <div className="absolute inset-0 pattern-dots" />

                  <div className="relative">
                    <div className="mx-auto w-14 h-14 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-white/25 transition-colors">
                      <Icon className="w-7 h-7 text-gold-300" />
                    </div>
                    <h3 className="font-semibold text-white text-lg mb-1">{room.name}</h3>
                    <p className="text-sm text-white/70">{room.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
