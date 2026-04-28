// DATA TEAM
export type TeamMember = {
  id: number
  name: string
  position: string
  division: string
  photo: string
  description: string
}

// DATA LAYANAN
export type ServiceItem = {
  id: number
  title: string
  description: string
  icon: string
  startPrice: string
  badges: string[]
  photo: string
}

// DATA TESTIMONIAL
export type TestimonialItem = {
  id: number
  quote: string
  name: string
}

// DATA FAQ
export type FAQItem = {
  id: number
  question: string
  answer: string
}

// DATA EVENT
export type EventItem = {
  id: number
  title: string
  description: string
  location: string
  status: "coming-soon" | "open" | "closed"
  photo: string
}

// DATA EVENT ACTIVITY (for EventActivitiesSection)
export type EventActivity = {
  id: number
  title: string
  description: string
  location: string
  images: string[]
  imagePosition: "left" | "right"
}

// DATA PRODUK
export type ProductItem = {
  id: number
  title: string
  description: string
  features: string[]
  coverImage: string
  learnMoreUrl: string
}

// DATA TESTIMONI
export type TestimonialItem = {
  id: number
  name: string
  quote: string
}

// DATA FAQ
export type FAQItem = {
  id: number
  question: string
  answer: string
}

// DATA KLIEN
export type ClientItem = {
  id: number
  name: string
  logo: string
}

// DATA STATISTIK (section 170+, 25+, 10+)
export type StatItem = {
  id: number
  value: string
  label: string
}