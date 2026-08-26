import { CheckCircle2, ShieldCheck } from "lucide-react"
import type React from "react"
import { useState } from "react"

interface CTASectionProps {
  onOpenSignUp: (email?: string) => void
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenSignUp }) => {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onOpenSignUp(email)
  }

  return (
    <section
      id="cta-section"
      className="py-20 sm:py-28 bg-[#F9E5E5] text-[#111A11] border-t-2 border-[#111A11] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-8 sm:p-14 bg-[#111A11] text-[#F9E5E5] border-2 border-[#111A11] shadow-[10px_10px_0px_0px_#4A9413] text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EEFF2B] border-2 border-[#111A11] text-xs font-black uppercase tracking-wider text-[#111A11] mb-5">
            <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
            <span>Accelerate Your Career Today</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#F9E5E5] font-serif-merriweather max-w-3xl mx-auto leading-tight">
            Land Your Next Dream Role in <br />
            <span className="text-[#EEFF2B]">
              Half the Time, with Double the Leverage.
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#F9E5E5]/80 max-w-xl mx-auto font-sans-arimo">
            Join over 12,000 engineers, designers, and tech leaders who replaced
            application dread with confident execution.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-3 p-2 bg-[#182418] border-2 border-[#2D452D] focus-within:border-[#EEFF2B] transition-all"
          >
            <input
              type="email"
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-transparent px-4 py-3 text-sm sm:text-base text-[#F9E5E5] placeholder-[#F9E5E5]/40 focus:outline-none font-sans-arimo"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider cursor-pointer shadow-[3px_3px_0px_0px_#EEFF2B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none border-2 border-[#111A11] transition-all"
            >
              <span>Get Started →</span>
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-[#F9E5E5]/75 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#EEFF2B]" /> Free Forever
              Core Plan
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#EEFF2B]" /> No Credit Card
              Required
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#4A9413]" /> 100% Private &
              Confidential
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
