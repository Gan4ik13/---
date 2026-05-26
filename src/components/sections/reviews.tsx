'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, CheckCircle } from 'lucide-react'

const reviewsList = [
  {
    name: 'Anna K.',
    city: 'Moscow',
    rating: 5,
    text: 'Washing machine stopped spinning. Master arrived in 40 minutes, found a broken belt, replaced it on the spot. Price matched the estimate. Very satisfied!',
    service: 'Washing Machine Repair',
    verified: true,
  },
  {
    name: 'Dmitry S.',
    city: 'Khimki',
    rating: 5,
    text: 'Dishwasher was leaking. Thought it would be expensive, but it was just a loose hose. Master tightened it and checked everything. Honest approach.',
    service: 'Dishwasher Repair',
    verified: true,
  },
  {
    name: 'Elena V.',
    city: 'Mytishchi',
    rating: 5,
    text: 'Called at 11 PM — pipe burst. Master arrived in 25 minutes! Fixed everything, cleaned up. Lifesavers.',
    service: 'Plumbing',
    verified: true,
  },
]

export function ReviewsSection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Customer Reviews</h2>
          <p className="mt-4 text-lg text-gray-600">Real reviews from verified customers</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviewsList.map((review, idx) => (
            <Card key={idx} className="h-full">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{review.text}</p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm text-gray-900">{review.name}</p>
                  <p className="text-xs text-gray-500">{review.city}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {review.verified && (
                    <Badge variant="success" className="flex items-center gap-1">
                      <CheckCircle size={12} />
                      Verified
                    </Badge>
                  )}
                  <span className="text-xs text-gray-400">{review.service}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
