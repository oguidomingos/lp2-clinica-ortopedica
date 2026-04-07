import { CLINIC_PHOTOS } from '../data/config'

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
          {CLINIC_PHOTOS.map((photo, i) => (
            <div
              key={i}
              className="animate-scale-in overflow-hidden rounded-2xl"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
