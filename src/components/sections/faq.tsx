'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqList = [
  {
    q: 'How quickly does the master arrive?',
    a: 'Average arrival time is 30-60 minutes in the city and 60-90 minutes in the suburbs. In emergency cases (leaks, flooding) — within 20-30 minutes.',
  },
  {
    q: 'How much does diagnosis cost?',
    a: 'Diagnosis is free if you proceed with the repair. If you decline — 500 ₽. We announce all prices before starting work.',
  },
  {
    q: 'Do you work on weekends and at night?',
    a: 'Yes, we work 24/7 including holidays. Night surcharge is only 20%.',
  },
  {
    q: 'What warranty do you provide?',
    a: 'Warranty up to 12 months for replaced parts and work. Warranty card is issued for every order.',
  },
  {
    q: 'Who are your masters?',
    a: 'All specialists undergo verification (passport, certificates), have at least 3 years of experience, and rating above 4.8.',
  },
  {
    q: 'Can I pay by card?',
    a: 'Yes — cash, card, or transfer. The master has a portable terminal.',
  },
]

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-gray-600">Everything you wanted to know about our service</p>
        </div>
        <div className="space-y-3">
          {faqList.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-gray-200 bg-white overflow-hidden"
            >
              <button
                className="flex w-full items-center justify-between px-6 py-4 text-left"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="font-medium text-gray-900">{item.q}</span>
                <ChevronDown
                  size={20}
                  className={cn(
                    'text-gray-400 transition-transform',
                    openIdx === idx && 'rotate-180'
                  )}
                />
              </button>
              <div
                className={cn(
                  'px-6 text-sm text-gray-600 transition-all',
                  openIdx === idx ? 'pb-4 max-h-40' : 'max-h-0 overflow-hidden'
                )}
              >
                {item.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
