import { MapPin, Navigation } from 'lucide-react'
import { CLINIC } from '../data/config'

export function Map() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-primary-50 text-primary-500 text-sm font-medium rounded-full mb-4">
              Localização
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Como Chegar
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Endereço</p>
                  <p className="text-sm text-gray-600">
                    {CLINIC.address}
                    <br />
                    {CLINIC.city}-{CLINIC.state} — CEP {CLINIC.cep}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                  <Navigation className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Horário de Funcionamento</p>
                  <p className="text-sm text-gray-600">
                    Segunda a Sexta: 8h às 18h
                    <br />
                    Sábado: 8h às 12h
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <iframe
              src={CLINIC.googleMapsEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da clínica no mapa"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
