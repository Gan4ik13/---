import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { leadSchema } from '@/lib/schemas'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = leadSchema.parse(body)

    const lead = await prisma.lead.create({
      data: {
        name: validated.name,
        phone: validated.phone,
        service: validated.service || null,
        city: validated.city || null,
        address: validated.address || null,
        comment: validated.comment || null,
        source: 'website',
        status: 'new',
      },
    })

    return NextResponse.json({ success: true, id: lead.id }, { status: 201 })
  } catch (error) {
    console.error('Lead error:', error)
    return NextResponse.json(
      { success: false, error: 'Invalid data' },
      { status: 400 }
    )
  }
}
