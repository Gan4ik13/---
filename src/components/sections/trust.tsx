'use client'

import { Shield, Clock, BadgeCheck, FileText, Users, ThumbsUp } from 'lucide-react'
import { Card } from '@/components/ui/card'

const trustItems = [
  {
    icon: Shield,
    title: 'Fixed price before arrival',
    desc: 'We announce the cost before the master leaves. No hidden fees.',
  },
  {
    icon: Clock,
    title: 'Arrive on time',
    desc: 'If late — discount 500 ₽. We respect your time.',
  },
  {
    icon: BadgeCheck,
    title: 'Verified masters',
    desc: 'All specialists pass verification and certification.',
  },
  {
    icon: FileText,
    title: 'Official contract',
    desc: 'We provide a receipt and warranty card for every order.',
  },
  {
    icon: Users,
    title: '15,000+ orders',
    desc: 'Completed repairs throughout Russia.',
  },
  {
    icon: ThumbsUp,
    title: 'No fix — no pay',
    desc: 'If we could not repair — you do not pay for the visit.',
  },
]

export function TrustSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Why choose us</h2>
          <p className="mt-4 text-lg text-gray-600">We work honestly — this is confirmed by thousands of clients</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustItems.map((item, idx) => (
            <Card key={idx} className="border-0 shadow-sm bg-gray-50">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-white p-2.5 text-primary-600 shadow-sm">
                  <item.icon size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
