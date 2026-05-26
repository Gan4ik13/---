'use client'

import { Phone, UserCheck, Wrench, FileCheck } from 'lucide-react'

const steps = [
  {
    icon: Phone,
    title: 'Submit request',
    desc: 'By phone or form. We call back in 2 minutes.',
  },
  {
    icon: UserCheck,
    title: 'Master assigned',
    desc: 'Verified specialist with rating 4.8+ is assigned to you.',
  },
  {
    icon: Wrench,
    title: 'Repair at your home',
    desc: 'Arrival in 30-90 minutes. All tools with master.',
  },
  {
    icon: FileCheck,
    title: 'Warranty documents',
    desc: 'Official receipt and warranty card up to 12 months.',
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">How It Works</h2>
          <p className="mt-4 text-lg text-gray-600">From call to completed repair in 4 steps</p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <div key={idx} className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg">
                <step.icon size={28} />
              </div>
              <h3 className="mt-6 font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{step.desc}</p>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-primary-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
