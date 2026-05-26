'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Star, CheckCircle, Filter } from 'lucide-react'

const allReviews = [
  {
    name: 'Anna K.',
    city: 'Moscow',
    rating: 5,
    text: 'Washing machine stopped spinning. Master arrived in 40 minutes, found a broken belt, replaced it on the spot. Price matched the estimate. Very satisfied!',
    service: 'Washing Machine Repair',
    verified: true,
    date: '2026-05-20',
  },
  {
    name: 'Dmitry S.',
    city: 'Khimki',
    rating: 5,
    text: 'Dishwasher was leaking. Thought it would be expensive, but it was just a loose hose. Master tightened it and checked everything. Honest approach.',
    service: 'Dishwasher Repair',
    verified: true,
    date: '2026-05-18',
  },
  {
    name: 'Elena V.',
    city: 'Mytishchi',
    rating: 5,
    text: 'Called at 11 PM — pipe burst. Master arrived in 25 minutes! Fixed everything, cleaned up. Lifesavers.',
    service: 'Plumbing',
    verified: true,
    date: '2026-05-15',
  },
  {
    name: 'Sergey P.',
    city: 'Moscow',
    rating: 4,
    text: 'Good service, master was polite. Took a bit longer than expected but the price was fair.',
    service: 'Clog Removal',
    verified: true,
    date: '2026-05-10',
  },
  {
    name: 'Maria L.',
    city: 'Korolyov',
    rating: 5,
    text: 'Verified meters for the management company. Everything was done quickly, all documents provided. Recommended!',
    service: 'Meter Verification',
    verified: true,
    date: '2026-05-05',
  },
  {
    name: 'Igor N.',
    city: 'Moscow',
    rating: 5,
    text: 'Assembled a large wardrobe and hung shelves. Fast, neat, no mess. Will call again.',
    service: 'Minor Home Repairs',
    verified: true,
    date: '2026-04-28',
  },
]

const filters = ['All', 'Washing Machine Repair', 'Dishwasher Repair', 'Plumbing', 'Clog Removal']

export default function ReviewsPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? allReviews
    : allReviews.filter((r) => r.service === activeFilter)

  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Customer Reviews</h1>
          <p className="mt-4 text-lg text-gray-600">Real feedback from our customers</p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <Star size={24} className="text-amber-400 fill-amber-400" />
            <span className="text-2xl font-bold">4.9</span>
            <span className="text-gray-500">out of 5</span>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-2">
          <Filter size={16} className="text-gray-400 mr-1" />
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeFilter === f
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((review, idx) => (
            <Card key={idx}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                {review.verified && (
                  <Badge variant="success" className="flex items-center gap-1">
                    <CheckCircle size={12} />
                    Verified
                  </Badge>
                )}
              </div>
              <p className="mt-3 text-gray-700">{review.text}</p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <div>
                  <span className="font-semibold text-gray-900">{review.name}</span>
                  <span className="text-gray-500">, {review.city}</span>
                </div>
                <div className="text-gray-400">
                  {review.service} · {review.date}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
