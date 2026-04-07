import { STATS } from '../data/config'

export function StatsBar() {
  return (
    <section className="bg-primary-500 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`animate-count-up delay-${(i + 1) * 100} text-center`}
            >
              <div className="text-3xl lg:text-4xl font-bold text-gold-300 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-primary-100">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
