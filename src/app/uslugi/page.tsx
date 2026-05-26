import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Wrench, Droplets, Settings, Hammer, Gauge, Home, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Wrench,
    title: 'Washing Machine Repair',
    desc: 'Repair of washing machines of all brands. Replacement of bearings, belts, pumps, control modules. Free diagnosis with repair.',
    price: 'from 1,500 ₽',
    tags: ['Samsung', 'LG', 'Bosch', 'Indesit', 'Candy'],
    href: '/uslugi/washing-machine',
  },
  {
    icon: Settings,
    title: 'Dishwasher Repair',
    desc: 'Leak elimination, pump replacement, heating element repair, error reset. All brands.',
    price: 'from 1,800 ₽',
    tags: ['Bosch', 'Siemens', 'Electrolux'],
    href: '/uslugi/dishwasher',
  },
  {
    icon: Droplets,
    title: 'Plumbing Services',
    desc: 'Faucet replacement, pipe repair, toilet installation, water heater connection.',
    price: 'from 1,000 ₽',
    tags: ['Emergency', 'Installation', 'Replacement'],
    href: '/uslugi/plumbing',
  },
  {
    icon: Hammer,
    title: 'Clog Removal',
    desc: 'Professional equipment for any complexity. Bathtubs, sinks, toilets, sewer pipes.',
    price: 'from 2,000 ₽',
    tags: ['Mechanical', 'Hydrodynamic', 'Video inspection'],
    href: '/uslugi/clog',
  },
  {
    icon: Gauge,
    title: 'Meter Verification',
    desc: 'Official verification of water meters with documentation for the management company.',
    price: 'from 1,200 ₽',
    tags: ['Hot water', 'Cold water', 'Documentation'],
    href: '/uslugi/meter-verification',
  },
  {
    icon: Home,
    title: 'Minor Home Repairs',
    desc: 'Furniture assembly, drilling, hanging shelves, sockets, switches, lamps.',
    price: 'from 800 ₽',
    tags: ['Furniture', 'Electrical', 'Mounting'],
    href: '/uslugi/minor-repair',
  },
]

export default function ServicesPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">All Services</h1>
          <p className="mt-4 text-lg text-gray-600">Professional repair and installation at your home</p>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {services.map((service) => (
            <Card key={service.href} className="group transition-shadow hover:shadow-md">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
                  <service.icon size={28} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">{service.title}</h2>
                    <span className="text-sm font-bold text-primary-600">{service.price}</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">{service.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                  <Link
                    href={service.href}
                    className="mt-4 inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700"
                  >
                    Details <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
