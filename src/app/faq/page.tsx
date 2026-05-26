'use client'

import { useState } from 'react'
import { ChevronDown, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const faqList = [
  {
    q: 'How quickly does the master arrive?',
    a: 'Average arrival time is 30-60 minutes in the city and 60-90 minutes in the suburbs. In emergency cases (leaks, flooding) — within 20-30 minutes.',
    category: 'Speed',
  },
  {
    q: 'How much does diagnosis cost?',
    a: 'Diagnosis is free if you proceed with the repair. If you decline — 500 ₽. We announce all prices before starting work.',
    category: 'Pricing',
  },
  {
    q: 'Do you work on weekends and at night?',
    a: 'Yes, we work 24/7 including holidays. Night surcharge is only 20%.',
    category: 'Schedule',
  },
  {
    q: 'What warranty do you provide?',
    a: 'Warranty up to 12 months for replaced parts and work. Warranty card is issued for every order.',
    category: 'Warranty',
  },
  {
    q: 'Who are your masters?',
    a: 'All specialists undergo verification (passport, certificates), have at least 3 years of experience, and rating above 4.8.',
    category: 'Masters',
  },
  {
    q: 'Can I pay by card?',
    a: 'Yes — cash, card, or transfer. The master has a portable terminal.',
    category: 'Payment',
  },
  {
    q: 'What if the master cannot fix it?',
    a: 'If we could not repair — you do not pay for the visit. This is our official policy.',
    category: 'Guarantee',
  },
  {
    q: 'Do you use original parts?',
    a: 'We use both original and high-quality analog parts. You choose. Originals come with manufacturer warranty.',
    category: 'Parts',
  },
]

const categories = ['All', ...Array.from(new Set(faqList.map((f) => f.category)))]

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? faqList
    : faqList.filter((f) => f.category === activeCategory)

  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">FAQ</h1>
          <p className="mt-4 text-lg text-gray-600">Answers to the most popular questions</p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === c
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-gray-200 bg-white overflow-hidden"
            >
              <button
                className="flex w-full items-center justify-between px-6 py-4 text-left"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="font-medium text-gray-900 pr-4">{item.q}</span>
                <ChevronDown
                  size={20}
                  className={cn(
                    'text-gray-400 transition-transform shrink-0',
                    openIdx === idx && 'rotate-180'
                  )}
                />
              </button>
              <div
                className={cn(
                  'px-6 text-sm text-gray-600 transition-all',
                  openIdx === idx ? 'pb-4 max-h-60' : 'max-h-0 overflow-hidden'
                )}
              >
                {item.a}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-primary-50 p-8 text-center">
          <h3 className="text-lg font-semibold text-gray-900">Did not find an answer?</h3>
          <p className="mt-2 text-gray-600">Call us — we will answer any question</p>
          <div className="mt-4 flex justify-center">
            <a href="tel:+79999999999">
              <Button>
                <Phone size={18} className="mr-2" />
                Call
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
