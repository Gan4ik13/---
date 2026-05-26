'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Wrench, Droplets, Settings, Hammer, Gauge, Home } from 'lucide-react'

const servicesList = [
  {
    icon: Wrench,
    title: 'Washing Machine Repair',
    desc: 'Any brands: Bosch, LG, Samsung, Indesit. Diagnosis from 0 rub.',
    href: '/uslugi/washing-machine',
    price: 'from 1,500 ₽',
  },
  {
    icon: Settings,
    title: 'Dishwasher Repair',
    desc: 'Leak elimination, pump replacement, error reset.',
    href: '/uslugi/dishwasher',
    price: 'from 1,800 ₽',
  },
  {
    icon: Droplets,
    title: 'Plumbing Services',
    desc: 'Faucet replacement, pipe repair, toilet installation.',
    href: '/uslugi/plumbing',
    price: 'from 1,000 ₽',
  },
  {
    icon: Hammer,
    title: 'Clog Removal',
    desc: 'Professional equipment. 100% result guarantee.',
    href: '/uslugi/clog',
    price: 'from 2,000 ₽',
  },
  {
    icon: Gauge,
    title: 'Meter Verification',
    desc: 'Official verification with documentation.',
    href: '/uslugi/meter-verification',
    price: 'from 1,200 ₽',
  },
  {
    icon: Home,
    title: 'Minor Home Repairs',
    desc: 'Furniture assembly, drilling, hanging, electrical.',
    href: '/uslugi/minor-repair',
    price: 'from 800 ₽',
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Our Services</h2>
          <p className="mt-4 text-lg text-gray-600">Professional repair at your home</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service) => (
            <Link key={service.href} href={service.href} className="group">
              <Card className="h-full transition-shadow hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-primary-50 p-3 text-primary-600">
                    <service.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">{service.desc}</p>
                    <p className="mt-3 text-sm font-semibold text-primary-600">{service.price}</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
