import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    if (!id || typeof id !== 'string') {
      return NextResponse.json({ error: 'Invalid college id' }, { status: 400 })
    }

    const college = await prisma.college.findUnique({
      where: { id },
      include: {
        reviews: {
          orderBy: { createdAt: 'desc' },
        },
      },
    })

    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 })
    }

    return NextResponse.json(college)
  } catch (error) {
    console.error('GET /api/colleges/[id] failed:', error)
    return NextResponse.json(
      { error: 'Failed to fetch college details.' },
      { status: 500 }
    )
  }
}
