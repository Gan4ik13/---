import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { callbackSchema } from '@/lib/schemas'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = callbackSchema.parse(body)

    const callback = await prisma.callback.create({
      data: {
        phone: validated.phone,
        status: 'new',
      },
    })

    return NextResponse.json({ success: true, id: callback.id }, { status: 201 })
  } catch (error) {
    console.error('Callback error:', error)
    return NextResponse.json(
      { success: false, error: 'Invalid data' },
      { status: 400 }
    )
  }
}
