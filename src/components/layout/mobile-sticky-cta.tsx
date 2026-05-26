'use client'

import { Phone, MessageCircle } from 'lucide-react'

export function MobileStickyCTA() {
  const phone = process.env.NEXT_PUBLIC_PHONE || '+79999999999'

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="flex items-center gap-2 bg-white border-t border-gray-200 p-3 shadow-lg">
        <a
          href={`tel:${phone}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary-600 py-3 text-sm font-semibold text-white active:bg-primary-700"
        >
          <Phone size={18} />
          Call
        </a>
        <a
          href={`https://wa.me/${phone}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-500 py-3 text-sm font-semibold text-white active:bg-green-600"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </div>
    </div>
  )
}
