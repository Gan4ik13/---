'use client'

import { Button } from '@/components/ui/button'
import { Phone, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export function CTASection() {
  const phone = process.env.NEXT_PUBLIC_PHONE || '+79999999999'

  return (
    <section className="py-16 md:py-24 bg-primary-600">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Need a master urgently?
          </h2>
          <p className="mt-4 text-lg text-primary-100">
            Call or write — we will respond in 2 minutes and send the nearest specialist
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={`tel:${phone}`}>
              <Button size="lg" variant="secondary" className="w-full sm:w-auto bg-white text-primary-700 hover:bg-gray-100">
                <Phone size={18} className="mr-2" />
                Call
              </Button>
            </a>
            <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="w-full sm:w-auto bg-green-500 hover:bg-green-600 border-0">
                <MessageCircle size={18} className="mr-2" />
                WhatsApp
              </Button>
            </a>
          </div>
          <p className="mt-4 text-sm text-primary-200">
            Working 24/7. Average arrival 30 minutes.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
