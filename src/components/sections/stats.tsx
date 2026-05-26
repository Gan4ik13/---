'use client'

import CountUp from 'react-countup'
import { Star, Users, Wrench, Clock } from 'lucide-react'

const statsList = [
  { icon: Users, value: 15000, suffix: '+', label: 'Completed orders' },
  { icon: Star, value: 49, suffix: '/5', label: 'Average rating', prefix: '4.' },
  { icon: Wrench, value: 350, suffix: '+', label: 'Verified masters' },
  { icon: Clock, value: 30, suffix: ' min', label: 'Average arrival time' },
]

export function StatsSection() {
  return (
    <section className="py-12 bg-primary-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {statsList.map((stat, idx) => (
            <div key={idx} className="text-center text-white">
              <stat.icon size={32} className="mx-auto mb-3 opacity-80" />
              <div className="text-3xl font-bold md:text-4xl">
                {stat.prefix}
                <CountUp end={stat.value} duration={2} separator=" " />
                {stat.suffix}
              </div>
              <div className="mt-1 text-sm opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
