export type LocationType = 'food' | 'transport' | 'academic' | 'hustle' | 'campus'

export interface Location {
  id: string
  name: string
  type: LocationType
  lat: number
  lng: number
  description: string
  priceRange?: string
  hours?: string
  tips?: string
  rating?: number
  isOpen?: boolean
  tags?: string[]
}

export const UNILAG_LOCATIONS: Location[] = [
  // === FOOD VENDORS ===
  {
    id: 'f1',
    name: 'Mama Tope\'s Buka — Moremi Junction',
    type: 'food',
    lat: 6.5170,
    lng: 3.3905,
    description: 'Best mama-put near female halls. Eba, egusi, amala daily. Students rush here after lectures.',
    priceRange: '₦300 – ₦600',
    hours: '7:00 AM – 8:00 PM',
    tips: 'Go before 1PM for fresh soup. Thursdays have the best egusi!',
    rating: 4.7,
    isOpen: true,
    tags: ['eba', 'rice', 'amala', 'cheap']
  },
  {
    id: 'f2',
    name: 'Faculty of Engineering Canteen',
    type: 'food',
    lat: 6.5198,
    lng: 3.3882,
    description: 'Affordable canteen serving rice, beans, plantain, and local dishes daily.',
    priceRange: '₦400 – ₦700',
    hours: '8:00 AM – 6:00 PM (Mon–Fri)',
    tips: 'Student ID gets you 10% off some days. Lunch rush 12–2PM.',
    rating: 4.2,
    isOpen: true,
    tags: ['rice', 'beans', 'affordable', 'engineering']
  },
  {
    id: 'f3',
    name: 'SUB Canteen — Student Union Building',
    type: 'food',
    lat: 6.5155,
    lng: 3.3870,
    description: 'Central student canteen. Various food stalls with competitive prices.',
    priceRange: '₦350 – ₦800',
    hours: '7:30 AM – 9:00 PM',
    tips: 'Multiple vendors = price comparison opportunity! Shawarma stand is popular.',
    rating: 4.4,
    isOpen: true,
    tags: ['shawarma', 'rice', 'snacks', 'central']
  },
  {
    id: 'f4',
    name: 'Akoka Market Food Row',
    type: 'food',
    lat: 6.5220,
    lng: 3.3920,
    description: 'Row of bukas and food stalls just outside campus. Cheapest food near UNILAG.',
    priceRange: '₦200 – ₦500',
    hours: '6:00 AM – 10:00 PM',
    tips: 'Cheapest spot around! Beans and bread for ₦200. Bring your plate for discount.',
    rating: 4.5,
    isOpen: true,
    tags: ['buka', 'cheap', 'beans', 'akoka', 'market']
  },
  {
    id: 'f5',
    name: 'Abule-Oja Food Stalls',
    type: 'food',
    lat: 6.5135,
    lng: 3.3850,
    description: 'Popular food area for off-campus students. Many options including Indomie, rice, and local soups.',
    priceRange: '₦250 – ₦600',
    hours: '7:00 AM – 11:00 PM',
    tips: 'Late-night spot available. Night rice ₦400. Ask for "student portion" for more food.',
    rating: 4.3,
    isOpen: true,
    tags: ['indomie', 'night food', 'affordable', 'abule-oja']
  },
  {
    id: 'f6',
    name: 'CMB Medical Area Canteen',
    type: 'food',
    lat: 6.5175,
    lng: 3.3858,
    description: 'Small canteen serving medical students. Decent food, less crowded.',
    priceRange: '₦400 – ₦750',
    hours: '7:00 AM – 7:00 PM',
    tips: 'Less crowded than SUB. Medical students favorite spot for quick meals.',
    rating: 4.1,
    isOpen: true,
    tags: ['medical', 'quiet', 'rice', 'soup']
  },
  {
    id: 'f7',
    name: 'Faculty of Arts Buka Row',
    type: 'food',
    lat: 6.5165,
    lng: 3.3895,
    description: 'Row of food vendors near Faculty of Arts. Known for amala and gbegiri.',
    priceRange: '₦300 – ₦600',
    hours: '8:00 AM – 7:00 PM',
    tips: 'Best amala in UNILAG area. Ask for "well-done" assorted meat.',
    rating: 4.6,
    isOpen: true,
    tags: ['amala', 'gbegiri', 'arts', 'local']
  },
  {
    id: 'f8',
    name: 'Yaba Market Eateries',
    type: 'food',
    lat: 6.5089,
    lng: 3.3756,
    description: 'Many affordable eateries in Yaba market area. 15-20 mins from UNILAG.',
    priceRange: '₦200 – ₦500',
    hours: '6:00 AM – 9:00 PM',
    tips: 'Cheaper than on-campus. Take danfo from main gate. Great variety.',
    rating: 4.4,
    isOpen: true,
    tags: ['yaba', 'market', 'cheap', 'variety']
  },

  // === TRANSPORT ===
  {
    id: 't1',
    name: 'UNILAG Main Gate Bus Stop',
    type: 'transport',
    lat: 6.5148,
    lng: 3.3862,
    description: 'Main campus entrance. Danfo, keke, and campus shuttle pickup point.',
    priceRange: 'Shuttle: FREE | Danfo: ₦100–₦200',
    hours: '24/7',
    tips: 'Campus shuttle runs 7AM–9PM with student ID (FREE). Danfo to Yaba ₦100.',
    rating: 4.0,
    isOpen: true,
    tags: ['shuttle', 'danfo', 'free', 'main gate']
  },
  {
    id: 't2',
    name: 'Akoka Bus Stop',
    type: 'transport',
    lat: 6.5228,
    lng: 3.3932,
    description: 'Back gate transport hub. Access to Bariga, Shomolu routes.',
    priceRange: '₦100 – ₦300',
    hours: '5:00 AM – 11:00 PM',
    tips: 'Less crowded than main gate. Keke to Bariga ₦150. Danfo to CMS ₦300.',
    rating: 3.8,
    isOpen: true,
    tags: ['akoka', 'keke', 'bariga', 'transport']
  },
  {
    id: 't3',
    name: 'Yaba BRT Station',
    type: 'transport',
    lat: 6.5082,
    lng: 3.3762,
    description: 'BRT bus rapid transit. Lagos Island, Oshodi, Mile 2 routes.',
    priceRange: '₦100 – ₦500',
    hours: '5:30 AM – 10:30 PM',
    tips: 'Fastest to Lagos Island. Get BRT card at station (₦500 card + credit). Avoid 7-9AM rush.',
    rating: 4.2,
    isOpen: true,
    tags: ['BRT', 'yaba', 'island', 'fast']
  },
  {
    id: 't4',
    name: 'Fadeyi BRT Stop',
    type: 'transport',
    lat: 6.5145,
    lng: 3.3724,
    description: 'Another BRT access point. Connects to major Lagos routes.',
    priceRange: '₦100 – ₦400',
    hours: '5:30 AM – 10:30 PM',
    tips: 'Good for Ikeja and Oshodi direction. Less crowded than Yaba station.',
    rating: 4.0,
    isOpen: true,
    tags: ['BRT', 'fadeyi', 'ikeja', 'oshodi']
  },
  {
    id: 't5',
    name: 'Campus Shuttle Stop — Faculty Area',
    type: 'transport',
    lat: 6.5185,
    lng: 3.3888,
    description: 'Internal UNILAG shuttle stop serving faculty zones.',
    priceRange: 'FREE with Student ID',
    hours: '7:00 AM – 9:00 PM',
    tips: '100% FREE with valid UNILAG ID card! Runs every 15-30 minutes on weekdays.',
    rating: 4.5,
    isOpen: true,
    tags: ['free', 'shuttle', 'internal', 'campus']
  },
  {
    id: 't6',
    name: 'Keke Napep Park — Sports Complex',
    type: 'transport',
    lat: 6.5160,
    lng: 3.3910,
    description: 'Keke (tricycle) pickup near sports complex. Quick trips around campus vicinity.',
    priceRange: '₦150 – ₦300',
    hours: '6:00 AM – 10:00 PM',
    tips: 'Negotiate price before entering. Flat rate to Akoka market ₦200.',
    rating: 3.9,
    isOpen: true,
    tags: ['keke', 'tricycle', 'sports complex', 'campus']
  },

  // === ACADEMIC ===
  {
    id: 'a1',
    name: 'UNILAG Main Library',
    type: 'academic',
    lat: 6.5172,
    lng: 3.3875,
    description: 'Central university library. Multi-floor study spaces, computers, journals.',
    priceRange: 'FREE for registered students',
    hours: 'Mon–Fri: 8:00 AM – 10:00 PM | Sat: 9:00 AM – 6:00 PM',
    tips: 'Bring student ID. 4th floor quietest for exams. Free WiFi inside. Past questions archive available.',
    rating: 4.6,
    isOpen: true,
    tags: ['library', 'study', 'wifi', 'free', 'quiet']
  },
  {
    id: 'a2',
    name: 'Faculty of Engineering Library',
    type: 'academic',
    lat: 6.5195,
    lng: 3.3880,
    description: 'Engineering-specific library with technical textbooks and journals.',
    priceRange: 'FREE',
    hours: '8:00 AM – 8:00 PM (Weekdays)',
    tips: 'Better for Engineering students. Less crowded than main library. Good AC!',
    rating: 4.3,
    isOpen: true,
    tags: ['engineering', 'library', 'technical', 'AC']
  },
  {
    id: 'a3',
    name: 'Student Union Study Hall',
    type: 'academic',
    lat: 6.5158,
    lng: 3.3868,
    description: 'Open study space in Student Union Building. Groups welcome.',
    priceRange: 'FREE',
    hours: '8:00 AM – 10:00 PM',
    tips: 'Good for group study. Noisy sometimes. Power available for laptop charging.',
    rating: 4.0,
    isOpen: true,
    tags: ['study', 'group', 'SUB', 'charging']
  },
  {
    id: 'a4',
    name: 'ICT Centre — Computer Lab',
    type: 'academic',
    lat: 6.5168,
    lng: 3.3860,
    description: 'University computer center. Free computer access, printing services.',
    priceRange: 'Free access | Printing ₦20/page',
    hours: '8:00 AM – 6:00 PM (Mon–Fri)',
    tips: 'Book computer time online. Great for TMA submission. Printing available.',
    rating: 4.2,
    isOpen: true,
    tags: ['computer', 'printing', 'internet', 'ICT', 'TMA']
  },

  // === SIDE HUSTLES ===
  {
    id: 'h1',
    name: 'UNILAG Tech Hub / Innovation Centre',
    type: 'hustle',
    lat: 6.5180,
    lng: 3.3870,
    description: 'Innovation and entrepreneurship center. Coworking, mentoring, startup support.',
    priceRange: 'Free student membership',
    hours: '9:00 AM – 6:00 PM (Mon–Sat)',
    tips: 'Free workshops on coding, design, business. Great networking spot. Apply for grants here.',
    rating: 4.7,
    isOpen: true,
    tags: ['tech', 'startup', 'networking', 'free', 'workshops']
  },
  {
    id: 'h2',
    name: 'Yaba Print & Design Hub',
    type: 'hustle',
    lat: 6.5096,
    lng: 3.3770,
    description: 'Printing, design, and business services hub near Yaba. Good for side hustle needs.',
    priceRange: '₦20 – ₦500 per job',
    hours: '8:00 AM – 8:00 PM',
    tips: 'Print flyers, business cards cheap. Learn printing skills here. Good place to freelance.',
    rating: 4.1,
    isOpen: true,
    tags: ['printing', 'design', 'flyers', 'freelance', 'yaba']
  },
  {
    id: 'h3',
    name: 'Akoka Business Strip',
    type: 'hustle',
    lat: 6.5225,
    lng: 3.3930,
    description: 'Student business area. Many student entrepreneurs sell here — clothes, gadgets, food.',
    priceRange: 'Varies',
    hours: '9:00 AM – 9:00 PM',
    tips: 'Great market for thrift/second-hand fashion business. Student customers already here.',
    rating: 4.3,
    isOpen: true,
    tags: ['business', 'thrift', 'market', 'akoka', 'student']
  },
]

export const MAP_CENTER: [number, number] = [6.5175, 3.3882]
export const MAP_ZOOM = 15

export const TYPE_CONFIG = {
  food: {
    label: 'Food Vendors',
    emoji: '🍽️',
    color: '#FF6B35',
    bgColor: 'rgba(255,107,53,0.15)',
    borderColor: 'rgba(255,107,53,0.4)',
  },
  transport: {
    label: 'Transport',
    emoji: '🚌',
    color: '#00B4D8',
    bgColor: 'rgba(0,180,216,0.15)',
    borderColor: 'rgba(0,180,216,0.4)',
  },
  academic: {
    label: 'Academic',
    emoji: '📚',
    color: '#7B2FBE',
    bgColor: 'rgba(123,47,190,0.15)',
    borderColor: 'rgba(123,47,190,0.4)',
  },
  hustle: {
    label: 'Side Hustles',
    emoji: '💼',
    color: '#FFD700',
    bgColor: 'rgba(255,215,0,0.15)',
    borderColor: 'rgba(255,215,0,0.4)',
  },
  campus: {
    label: 'Campus',
    emoji: '🏫',
    color: '#00A651',
    bgColor: 'rgba(0,166,81,0.15)',
    borderColor: 'rgba(0,166,81,0.4)',
  },
}
