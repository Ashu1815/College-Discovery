export type College = {
  id: string
  name: string
  city: string
  state: string
  feesPerYear: number
  rating: number
  courses: string[]
  type: string
  establishedYear: number
  description: string
  placementAvgLPA: number
  placementTopLPA: number
  imageUrl: string | null
}

export type Review = {
  id: string
  authorName: string
  rating: number
  comment: string
  createdAt: string
}

export type CollegeWithReviews = College & {
  reviews: Review[]
}

export type CollegeListResponse = {
  colleges: College[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export type CollegeFilters = {
  search?: string
  city?: string
  type?: string
  minFees?: number
  maxFees?: number
  minRating?: number
  page?: number
  sortBy?: 'rating' | 'feesPerYear' | 'name'
  sortOrder?: 'asc' | 'desc'
}
