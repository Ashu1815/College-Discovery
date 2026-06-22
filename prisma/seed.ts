import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const cities = [
  { city: 'Delhi', state: 'Delhi' },
  { city: 'Mumbai', state: 'Maharashtra' },
  { city: 'Bengaluru', state: 'Karnataka' },
  { city: 'Pune', state: 'Maharashtra' },
  { city: 'Chennai', state: 'Tamil Nadu' },
  { city: 'Hyderabad', state: 'Telangana' },
  { city: 'Kolkata', state: 'West Bengal' },
  { city: 'Ludhiana', state: 'Punjab' },
  { city: 'Chandigarh', state: 'Chandigarh' },
  { city: 'Jaipur', state: 'Rajasthan' },
  { city: 'Ahmedabad', state: 'Gujarat' },
  { city: 'Indore', state: 'Madhya Pradesh' },
]

const collegeNamePrefixes = [
  'National Institute of', 'Indian Institute of', 'Shri Ram College of',
  'Manipal Institute of', 'Vellore Institute of', 'Amity School of',
  'Government College of', 'Sardar Patel Institute of', 'Lovely Professional',
  'Thapar Institute of', 'BITS School of', 'Symbiosis Institute of',
  'Christ Institute of', 'Jaypee Institute of', 'KIIT School of',
]

const collegeNameSuffixes = [
  'Technology', 'Engineering', 'Management', 'Science & Technology',
  'Business Studies', 'Applied Sciences', 'Information Technology',
]

const courseSets = [
  ['B.Tech CSE', 'B.Tech ECE', 'M.Tech CSE'],
  ['MBA', 'BBA', 'PGDM'],
  ['B.Tech Mechanical', 'B.Tech Civil', 'M.Tech Mechanical'],
  ['B.Tech CSE', 'MBA', 'BCA', 'MCA'],
  ['B.Sc Physics', 'B.Sc Chemistry', 'M.Sc Data Science'],
]

const collegeTypes = ['Government', 'Private', 'Deemed']

const campusImages = [
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&h=500&fit=crop',
]

const reviewComments = [
  'Great faculty and strong placement support. Campus life was vibrant.',
  'Infrastructure could be better but academics are solid.',
  'Placements exceeded my expectations, especially for CSE branch.',
  'Decent college, but fee hikes every year were frustrating.',
  'Loved the peer group and the industry exposure through internships.',
  'Average experience. Library and labs need an upgrade.',
  'Faculty is very approachable and supportive for research work.',
  'Good ROI for the fees paid. Would recommend to juniors.',
]

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomFloat(min: number, max: number, decimals = 1): number {
  const val = Math.random() * (max - min) + min
  return parseFloat(val.toFixed(decimals))
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

async function main() {
  console.log('Clearing existing data...')
  await prisma.review.deleteMany()
  await prisma.college.deleteMany()

  console.log('Seeding colleges...')

  const collegesData = []

  for (let i = 0; i < 36; i++) {
    const location = randomItem(cities)
    const name = `${randomItem(collegeNamePrefixes)} ${randomItem(collegeNameSuffixes)}, ${location.city}`
    const feesPerYear = randomInt(40, 450) * 1000 // 40k to 450k per year
    const rating = randomFloat(3.0, 4.9)
    const courses = randomItem(courseSets)
    const type = randomItem(collegeTypes)
    const establishedYear = randomInt(1965, 2015)
    const placementAvgLPA = randomFloat(3.5, 22)
    const placementTopLPA = parseFloat((placementAvgLPA + randomFloat(5, 40)).toFixed(1))

    collegesData.push({
      name,
      city: location.city,
      state: location.state,
      feesPerYear,
      rating,
      courses,
      type,
      establishedYear,
      description: `${name} is a ${type.toLowerCase()} institution established in ${establishedYear}, offering programs in ${courses.join(', ')}. Known for ${rating >= 4.3 ? 'excellent' : rating >= 3.8 ? 'strong' : 'decent'} placement records and a growing alumni network across India.`,
      placementAvgLPA,
      placementTopLPA,
      imageUrl: randomItem(campusImages),
    })
  }

  for (const data of collegesData) {
    const college = await prisma.college.create({ data })

    // add 2-4 reviews per college
    const reviewCount = randomInt(2, 4)
    for (let r = 0; r < reviewCount; r++) {
      await prisma.review.create({
        data: {
          collegeId: college.id,
          authorName: `Student${randomInt(100, 999)}`,
          rating: randomFloat(2.5, 5.0),
          comment: randomItem(reviewComments),
        },
      })
    }
  }

  console.log(`Seeded ${collegesData.length} colleges with reviews.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
