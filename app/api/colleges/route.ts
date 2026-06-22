import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Prisma } from '@prisma/client'

const PAGE_SIZE = 9

// Safely parse a number from query params, falling back to undefined if invalid.
// This is the "handle malformed input gracefully" requirement from the brief.
function parseNumber(value: string | null): number | undefined {
  if (value === null || value.trim() === '') return undefined
  const n = Number(value)
  return Number.isFinite(n) ? n : undefined
}

function parsePage(value: string | null): number {
  const n = parseNumber(value)
  if (n === undefined || n < 1) return 1
  return Math.floor(n)
}

const VALID_SORT_FIELDS = ['rating', 'feesPerYear', 'name'] as const
type SortField = typeof VALID_SORT_FIELDS[number]

function parseSortBy(value: string | null): SortField {
  if (value && (VALID_SORT_FIELDS as readonly string[]).includes(value)) {
    return value as SortField
  }
  return 'rating'
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams

    const search = searchParams.get('search')?.trim() || undefined
    const city = searchParams.get('city')?.trim() || undefined
    const type = searchParams.get('type')?.trim() || undefined
    const minFees = parseNumber(searchParams.get('minFees'))
    const maxFees = parseNumber(searchParams.get('maxFees'))
    const minRating = parseNumber(searchParams.get('minRating'))
    const page = parsePage(searchParams.get('page'))
    const sortBy = parseSortBy(searchParams.get('sortBy'))
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 'asc' : 'desc'

    const where: Prisma.CollegeWhereInput = {}

    if (search) {
      // search across name and city — case-insensitive
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { city: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (city) where.city = { equals: city, mode: 'insensitive' }
    if (type) where.type = { equals: type, mode: 'insensitive' }

    // Guard against minFees > maxFees being sent (swap silently rather than erroring)
    if (minFees !== undefined || maxFees !== undefined) {
      const lo = minFees !== undefined && maxFees !== undefined ? Math.min(minFees, maxFees) : minFees
      const hi = minFees !== undefined && maxFees !== undefined ? Math.max(minFees, maxFees) : maxFees
      where.feesPerYear = {
        ...(lo !== undefined ? { gte: lo } : {}),
        ...(hi !== undefined ? { lte: hi } : {}),
      }
    }

    if (minRating !== undefined) {
      where.rating = { gte: Math.max(0, Math.min(5, minRating)) }
    }

    const total = await prisma.college.count({ where })
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
    const safePage = Math.min(page, totalPages)

    const colleges = await prisma.college.findMany({
      where,
      orderBy: { [sortBy]: sortOrder },
      skip: (safePage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    })

    return NextResponse.json({
      colleges,
      total,
      page: safePage,
      pageSize: PAGE_SIZE,
      totalPages,
    })
  } catch (error) {
    console.error('GET /api/colleges failed:', error)
    return NextResponse.json(
      { error: 'Failed to fetch colleges. Please try again.' },
      { status: 500 }
    )
  }
}
