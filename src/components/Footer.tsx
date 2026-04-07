import { CLINIC } from '../data/config'

export function Footer() {
  return (
    <footer>
      {/* Gold accent gradient bar above footer */}
      <div className="h-[3px] bg-gradient-to-r from-primary-500 via-gold-300 to-primary-500" />

      <div className="bg-primary-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-gold-300 mb-1">
                {CLINIC.name}
              </h3>
              <p className="text-sm text-gold-200/70 mb-3">
                Ortopedista | Medicina da Dor
              </p>
              <p className="text-sm text-primary-200 leading-relaxed">
                Clínica Ortopédica Especializada em Alívio da Dor.
                <br />
                Diagnóstico, Tratamento e Reabilitação.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-sm text-white mb-3">Contato</h4>
              <div className="space-y-2 text-sm text-primary-200">
                <p>{CLINIC.phone}</p>
                <p>{CLINIC.address}</p>
                <p>
                  {CLINIC.city}-{CLINIC.state}
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-sm text-white mb-3">Responsável Técnico</h4>
              <div className="space-y-1 text-sm text-primary-200">
                <p>{CLINIC.crm}</p>
                <p>{CLINIC.rqe}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-700 pt-6 text-center">
            <p className="text-xs text-primary-300">
              © {new Date().getFullYear()} {CLINIC.name}. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
