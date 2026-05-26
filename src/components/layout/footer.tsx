import Link from 'next/link'
import { Phone, MapPin, Clock } from 'lucide-react'

export function Footer() {
  const phone = process.env.NEXT_PUBLIC_PHONE || '+7 (999) 999-99-99'

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-white">MasterService</h3>
            <p className="mt-4 text-sm text-gray-400">
              Professional home appliance repair. Fast, reliable, guaranteed.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Services</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/uslugi/washing-machine" className="hover:text-white">Washing Machine Repair</Link></li>
              <li><Link href="/uslugi/dishwasher" className="hover:text-white">Dishwasher Repair</Link></li>
              <li><Link href="/uslugi/plumbing" className="hover:text-white">Plumbing</Link></li>
              <li><Link href="/uslugi/clog" className="hover:text-white">Clog Removal</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Contacts</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href={`tel:${phone.replace(/\D/g, '')}`} className="hover:text-white">{phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} />
                <span>24/7, no days off</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Moscow and region</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 text-sm text-gray-500">
          MasterService. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
