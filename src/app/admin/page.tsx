'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Phone, User, Calendar, MapPin, MessageSquare, BarChart3, Users, Wrench } from 'lucide-react'

const mockLeads = [
  { id: '1', name: 'Ivan Petrov', phone: '+7 (999) 123-45-67', service: 'Washing Machine Repair', city: 'Moscow', status: 'new', createdAt: '2026-05-26 10:30' },
  { id: '2', name: 'Anna Sidorova', phone: '+7 (999) 987-65-43', service: 'Plumbing', city: 'Khimki', status: 'in_progress', createdAt: '2026-05-26 09:15' },
  { id: '3', name: 'Dmitry Kozlov', phone: '+7 (999) 456-78-90', service: 'Clog Removal', city: 'Mytishchi', status: 'completed', createdAt: '2026-05-25 18:45' },
  { id: '4', name: 'Elena Smirnova', phone: '+7 (999) 234-56-78', service: 'Dishwasher Repair', city: 'Moscow', status: 'new', createdAt: '2026-05-25 14:20' },
]

const stats = [
  { label: 'New requests', value: 12, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Today', value: 8, icon: Calendar, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Masters', value: 47, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Completed', value: 156, icon: Wrench, color: 'text-amber-600', bg: 'bg-amber-50' },
]

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  in_progress: 'bg-amber-100 text-amber-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

export default function AdminPage() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? mockLeads
    : mockLeads.filter((l) => l.status === filter)

  return (
    <div className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <div className="text-sm text-gray-500">Admin Panel</div>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className={`${stat.bg} border-0`}>
              <div className="flex items-center gap-3">
                <div className={`rounded-lg p-2 ${stat.bg}`}>
                  <stat.icon size={20} className={stat.color} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {['all', 'new', 'in_progress', 'completed'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filter === s
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {s === 'all' ? 'All' : s === 'in_progress' ? 'In Progress' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((lead) => (
            <Card key={lead.id} className="hover:shadow-sm transition-shadow">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary-50 p-2 text-primary-600">
                    <User size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900">{lead.name}</span>
                      <Badge className={statusColors[lead.status] || 'bg-gray-100 text-gray-600'}>
                        {lead.status}
                      </Badge>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Phone size={14} />
                        {lead.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Wrench size={14} />
                        {lead.service}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {lead.city}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:flex-col md:items-end">
                  <span className="text-xs text-gray-400">{lead.createdAt}</span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">Details</Button>
                    <a href={`tel:${lead.phone.replace(/\D/g, '')}`}>
                      <Button size="sm">Call</Button>
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
