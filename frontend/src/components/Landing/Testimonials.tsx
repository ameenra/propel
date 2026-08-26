import { CheckCircle2, Star } from "lucide-react"
import { motion } from "motion/react"
import type React from "react"
import type { Testimonial } from "./types"

interface TestimonialsProps {
  onOpenSignUp: () => void
}

const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Elena Rostova",
    role: "Senior Staff Frontend Architect",
    company: "Hired at Stripe",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    content:
      "I was managing 28 applications across 4 time zones. Spreadsheets broke down completely during the final onsite rounds. Propel kept my company notes, salary expectations, and thank-you timing pinpoint accurate. I negotiated a $42,000 higher signing package!",
    offerUplift: "+$42,000 Final Comp",
    timeToOffer: "24 days to signed offer",
    rating: 5,
  },
  {
    id: "test-2",
    name: "Marcus Vance",
    role: "Lead Product Designer",
    company: "Hired at Figma",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    content:
      "The Chrome Extension alone is worth gold. One click and the entire job description plus recruiter contact is indexed into my pipeline. I secured 3 simultaneous offers from Figma, Linear, and Vercel and chose my dream team with zero anxiety.",
    offerUplift: "3 Simultaneous Offers",
    timeToOffer: "18 days sprint",
    rating: 5,
  },
  {
    id: "test-3",
    name: "Priya Patel",
    role: "Senior Full Stack Specialist",
    company: "Hired at Notion",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    content:
      "I used to get ghosted because I would hesitate on follow-up emails. Propel’s AI follow-up drafts make checking in feel effortless and polite. The recruiter told me my follow-up was the cleanest they saw all quarter.",
    offerUplift: "+$28,500 Base Lift",
    timeToOffer: "31 days from start",
    rating: 5,
  },
]

export const Testimonials: React.FC<TestimonialsProps> = () => {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 bg-[#F9E5E5] text-[#111A11] border-t-2 border-[#111A11] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EEFF2B] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] text-xs font-black uppercase tracking-wider text-[#111A11] mb-4">
            <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
            <span>Proven Candidate Journeys</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111A11] font-serif-merriweather">
            From Application Chaos to <br />
            <span className="text-[#4A9413]">Multiple 6-Figure Offers</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#111A11]/75 font-sans-arimo">
            Join thousands of high-performing job seekers who transformed their
            search with Propel.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-7 bg-white border-2 border-[#111A11] shadow-[6px_6px_0px_0px_#111A11] hover:shadow-[8px_8px_0px_0px_#4A9413] hover:-translate-y-1 transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-4 text-[#111A11]">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-current text-[#4A9413]"
                    />
                  ))}
                </div>

                {/* Quote in Merriweather serif */}
                <p className="text-sm sm:text-base text-[#111A11] font-serif-merriweather leading-relaxed mb-6">
                  "{test.content}"
                </p>
              </div>

              {/* Author & Verification info */}
              <div className="pt-5 border-t-2 border-[#111A11]/15">
                <div className="flex items-center gap-3.5 mb-3">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-11 h-11 object-cover border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11]"
                  />
                  <div>
                    <h4 className="text-sm font-black text-[#111A11] flex items-center gap-1.5">
                      {test.name}
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4A9413]" />
                    </h4>
                    <p className="text-xs text-[#111A11]/60 font-medium">
                      {test.role}
                    </p>
                    <p className="text-xs font-black text-[#4A9413]">
                      {test.company}
                    </p>
                  </div>
                </div>

                {/* Outcome badge */}
                <div className="flex items-center justify-between text-[11px] bg-[#F9E5E5] p-2.5 border border-[#111A11]">
                  <span className="text-[#111A11] font-black uppercase">
                    {test.offerUplift}
                  </span>
                  <span className="text-[#111A11]/60 font-bold">
                    {test.timeToOffer}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Logos Band */}
        <div className="mt-16 pt-12 border-t-2 border-[#111A11]/20 text-center">
          <p className="text-xs uppercase font-black tracking-widest text-[#111A11]/60 mb-6">
            Candidates tracking roles at visionary companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-[#111A11]/75">
            <span className="text-lg sm:text-xl font-black tracking-wider font-sans-arimo hover:text-[#4A9413] transition-colors">
              STRIPE
            </span>
            <span className="text-lg sm:text-xl font-black tracking-wider font-sans-arimo hover:text-[#4A9413] transition-colors">
              FIGMA
            </span>
            <span className="text-lg sm:text-xl font-black tracking-wider font-sans-arimo hover:text-[#4A9413] transition-colors">
              AIRBNB
            </span>
            <span className="text-lg sm:text-xl font-black tracking-wider font-sans-arimo hover:text-[#4A9413] transition-colors">
              VERCEL
            </span>
            <span className="text-lg sm:text-xl font-black tracking-wider font-sans-arimo hover:text-[#4A9413] transition-colors">
              NOTION
            </span>
            <span className="text-lg sm:text-xl font-black tracking-wider font-sans-arimo hover:text-[#4A9413] transition-colors">
              LINEAR
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
