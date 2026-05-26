'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Phone, Clock, Shield, Star } from 'lucide-react'
import { motion } from 'framer-motion'

export function HeroSection() {
  const [phone, setPhone] = useState('')
  const sitePhone = process.env.NEXT_PUBLIC_PHONE || '+7 (999) 999-99-99'

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700 mb-6">
              <Star size={14} fill="currentColor" />
              4.9 rating, 15,000+ completed orders
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
              Master will arrive<br />
              <span className="text-primary-600">in 30 minutes</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-lg">
              Repair of washing machines, dishwashers, plumbing. Fixed price before arrival. Official warranty up to 1 year.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock size={18} className="text-primary-600" />
                24/7, no days off
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield size={18} className="text-primary-600" />
                Guarantee up to 12 months
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl bg-white p-6 shadow-xl border border-gray-100 md:p-8"
          >
            <h3 className="text-xl font-bold text-gray-900">Quick call master</h3>
            <p className="mt-2 text-sm text-gray-500">We will call back in 2 minutes and confirm arrival time</p>
            <form className="mt-6 space-y-4">
              <Input
                label="Your phone"
                placeholder="+7 (___) ___-__-__"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Button size="lg" className="w-full">
                <Phone size={18} className="mr-2" />
                Call master
              </Button>
            </form>
            <p className="mt-4 text-xs text-center text-gray-400">
              Or call directly:{' '}
              <a href={`tel:${sitePhone.replace(/\D/g, '')}`} className="text-primary-600 font-medium">
                {sitePhone}
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
