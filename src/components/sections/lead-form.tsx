'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Phone, CheckCircle } from 'lucide-react'

export function LeadForm({ className }: { className?: string }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={`rounded-2xl bg-green-50 p-6 text-center ${className}`}>
        <CheckCircle size={48} className="mx-auto text-green-500" />
        <h3 className="mt-4 text-lg font-semibold text-gray-900">Request sent!</h3>
        <p className="mt-2 text-sm text-gray-600">We will call you back within 2 minutes.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <Input label="Your name" placeholder="Ivan" required />
      <Input label="Phone" placeholder="+7 (999) 999-99-99" type="tel" required />
      <Input label="Service (optional)" placeholder="Washing machine repair" />
      <Button type="submit" size="lg" className="w-full" isLoading={loading}>
        <Phone size={18} className="mr-2" />
        Submit request
      </Button>
      <p className="text-xs text-center text-gray-400">
        By submitting, you agree to personal data processing
      </p>
    </form>
  )
}
