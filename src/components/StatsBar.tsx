import { STATS } from '../data/config'

export function StatsBar() {
  return (
    <section className="relative overflow-hidden">
      {/* Gold top border */}
      <div className="h-[3px] bg-gold-300" />

      <div className="relative bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 py-8">
        {/* Medical cross pattern overlay */}
        <div className="absolute inset-0 pattern-medical" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`animate-count-up delay-${(i + 1) * 100} text-center`}
              >
                <div className="text-3xl lg:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
