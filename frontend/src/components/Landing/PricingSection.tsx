import { Check } from "lucide-react"
import type React from "react"
import { useState } from "react"

interface PricingSectionProps {
  onOpenSignUp: () => void
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onOpenSignUp,
}) => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "yearly",
  )

  return (
    <section
      id="pricing"
      className="py-20 sm:py-28 bg-[#F9E5E5] text-[#111A11] border-t-2 border-[#111A11] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EEFF2B] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] text-xs font-black uppercase tracking-wider text-[#111A11] mb-4">
            <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
            <span>Transparent, Honest Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111A11] font-serif-merriweather">
            Start Free. Upgrade Only When <br />
            <span className="text-[#4A9413]">You Enter Final Rounds</span>
          </h2>
          <p className="mt-3 text-base text-[#111A11]/75 font-sans-arimo">
            No sneaky subscriptions. Keep your workspace forever.
          </p>

          {/* Billing Switcher */}
          <div className="mt-6 inline-flex items-center p-1 bg-white border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11]">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 text-xs uppercase font-black tracking-wider transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-[#111A11] text-[#EEFF2B]"
                  : "text-[#111A11]/70 hover:text-[#111A11]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("yearly")}
              className={`px-5 py-2 text-xs uppercase font-black tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                billingCycle === "yearly"
                  ? "bg-[#111A11] text-[#EEFF2B]"
                  : "text-[#111A11]/70 hover:text-[#111A11]"
              }`}
            >
              <span>Annual</span>
              <span className="text-[10px] bg-[#EEFF2B] text-[#111A11] px-1.5 py-0.5 font-black border border-[#111A11]">
                -25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Plan 1: Free Forever */}
          <div className="p-8 bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-black text-[#111A11]">
                  Free Starter
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#111A11] bg-[#F9E5E5] px-3 py-1 border border-[#111A11]">
                  Forever Free
                </span>
              </div>
              <div className="flex items-baseline gap-1 my-4">
                <span className="text-4xl sm:text-5xl font-black text-[#111A11] font-serif-merriweather">
                  $0
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#111A11]/60">
                  / forever
                </span>
              </div>
              <p className="text-sm text-[#111A11]/75 mb-6 font-sans-arimo">
                Everything essential to organize and track your search without
                spreadsheet chaos.
              </p>

              <div className="space-y-3 pt-4 border-t-2 border-[#111A11]/15">
                {[
                  "Up to 40 Active Job Applications",
                  "1-Click Chrome Extension Web Clipper",
                  "Interactive Kanban & List Boards",
                  "Interview Date Reminders",
                  "Export to CSV / Excel Anytime",
                  "Standard Email Support",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 text-sm text-[#111A11] font-medium"
                  >
                    <Check className="w-4 h-4 text-[#4A9413] shrink-0 stroke-[3]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              id="pricing-free-plan-btn"
              onClick={onOpenSignUp}
              className="mt-8 w-full py-3.5 px-4 bg-white hover:bg-[#F9E5E5] text-[#111A11] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            >
              Get Started Free — No CC Needed
            </button>
          </div>

          {/* Plan 2: Pro Booster */}
          <div className="p-8 bg-[#111A11] text-[#F9E5E5] border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#4A9413] flex flex-col justify-between relative">
            <div className="absolute top-0 right-0 bg-[#EEFF2B] text-[#111A11] text-[10px] font-black px-4 py-1 uppercase tracking-widest border-b-2 border-l-2 border-[#111A11]">
              Most Popular
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-black text-[#EEFF2B] flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#EEFF2B] rotate-45" />
                  Pro Booster
                </span>
              </div>
              <div className="flex items-baseline gap-1 my-4">
                <span className="text-4xl sm:text-5xl font-black text-[#EEFF2B] font-serif-merriweather">
                  {billingCycle === "yearly" ? "$9" : "$12"}
                </span>
                <span className="text-xs text-[#F9E5E5]/60 font-mono">
                  / month, billed {billingCycle}
                </span>
              </div>
              <p className="text-sm text-[#F9E5E5]/80 mb-6 font-sans-arimo">
                High-leverage negotiation tools, salary benchmarks, and AI
                recruiter draft copilot.
              </p>

              <div className="space-y-3 pt-4 border-t-2 border-[#2D452D]">
                {[
                  "Unlimited Job Applications & Archives",
                  "AI Recruiter Follow-up & Thank-You Drafter",
                  "Total Compensation & Offer Comparator",
                  "Vesting Schedule & Equity Simulator",
                  "Unlimited Interview Cheat Sheet Vaults",
                  "Priority 1-on-1 Strategy Support",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 text-sm text-[#F9E5E5] font-medium"
                  >
                    <Check className="w-4 h-4 text-[#EEFF2B] shrink-0 stroke-[3]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              id="pricing-pro-plan-btn"
              onClick={onOpenSignUp}
              className="mt-8 w-full py-3.5 px-4 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#EEFF2B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none border-2 border-[#111A11] transition-all cursor-pointer"
            >
              <span>Claim Pro with 14-Day Free Trial →</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
