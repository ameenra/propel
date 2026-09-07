export type JobStatus =
  | "wishlist"
  | "applied"
  | "interview"
  | "offer"
  | "rejected"

export interface JobApplication {
  id: string
  company: string
  role: string
  location: string
  salary: string
  salaryNum?: number
  status: JobStatus
  appliedDate: string
  nextStep?: string
  nextStepDate?: string
  logoBg: string
  tags: string[]
  notes?: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  avatar: string
  content: string
  offerUplift: string
  timeToOffer: string
  rating: number
}

export interface FAQItem {
  question: string
  answer: string
  category: "general" | "features" | "pricing" | "privacy"
}
