import { Award, CheckCircle2, Zap } from "lucide-react"
import type React from "react"
import { useState } from "react"

interface SuccessCalculatorProps {
  onOpenSignUp: () => void
}

export const SuccessCalculator: React.FC<SuccessCalculatorProps> = ({
  onOpenSignUp,
}) => {
  const [weeklyApps, setWeeklyApps] = useState<number>(15)
  const [targetSalary, setTargetSalary] = useState<number>(180000)

  // Calculations based on industry conversion data
  const standardResponseRate = 0.08
  const propelResponseRate = 0.28

  const standardMonthlyScreens = Math.round(
    weeklyApps * 4 * standardResponseRate,
  )
  const propelMonthlyScreens = Math.round(weeklyApps * 4 * propelResponseRate)

  const propelFinalRounds = Math.max(1, Math.round(propelMonthlyScreens * 0.35))
  const propelProjectedOffers = Math.max(1, Math.round(propelFinalRounds * 0.6))

  const estimatedNegotiationLift = Math.round(
    targetSalary * (propelProjectedOffers > 1 ? 0.14 : 0.07),
  )
  const estimatedDaysToOffer = Math.max(18, Math.round(65 - weeklyApps * 1.2))

  return (
    <section
      id="calculator"
      className="py-20 sm:py-28 bg-[#F9E5E5] text-[#111A11] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EEFF2B] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] text-xs font-black uppercase tracking-wider text-[#111A11] mb-4">
            <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
            <span>Interactive ROI Engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111A11] font-serif-merriweather">
            Calculate Your Career & Offer Acceleration
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#111A11]/75 font-sans-arimo">
            See how structured tracking and disciplined follow-up timing
            compound into multiple simultaneous offers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Controls Column */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] space-y-6">
            <h3 className="text-lg font-black text-[#111A11] flex items-center gap-2 uppercase tracking-wide">
              <Zap className="w-5 h-5 text-[#4A9413]" />
              <span>Search Parameters</span>
            </h3>

            {/* Slider 1: Weekly Applications */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="calc-weekly-apps"
                  className="text-xs uppercase tracking-wider font-bold text-[#111A11]"
                >
                  Weekly Applications
                </label>
                <span className="text-sm font-black text-[#111A11] font-mono bg-[#EEFF2B] px-2.5 py-1 border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11]">
                  {weeklyApps} apps/wk
                </span>
              </div>
              <input
                id="calc-weekly-apps"
                type="range"
                min="5"
                max="40"
                step="1"
                value={weeklyApps}
                onChange={(e) => setWeeklyApps(Number(e.target.value))}
                className="w-full h-2 bg-[#F9E5E5] border border-[#111A11] appearance-none cursor-pointer accent-[#4A9413]"
              />
              <div className="flex justify-between text-[11px] text-[#111A11]/60 mt-1 font-bold">
                <span>Selective (5)</span>
                <span>Balanced (20)</span>
                <span>Sprint (40)</span>
              </div>
            </div>

            {/* Slider 2: Target Base Salary */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="calc-target-salary"
                  className="text-xs uppercase tracking-wider font-bold text-[#111A11]"
                >
                  Target Base Salary
                </label>
                <span className="text-sm font-black text-[#111A11] font-mono bg-[#EEFF2B] px-2.5 py-1 border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11]">
                  ${(targetSalary / 1000).toFixed(0)}k / year
                </span>
              </div>
              <input
                id="calc-target-salary"
                type="range"
                min="80000"
                max="350000"
                step="5000"
                value={targetSalary}
                onChange={(e) => setTargetSalary(Number(e.target.value))}
                className="w-full h-2 bg-[#F9E5E5] border border-[#111A11] appearance-none cursor-pointer accent-[#4A9413]"
              />
              <div className="flex justify-between text-[11px] text-[#111A11]/60 mt-1 font-bold">
                <span>$80k</span>
                <span>$200k</span>
                <span>$350k+</span>
              </div>
            </div>

            <div className="p-4 bg-[#F9E5E5] border-2 border-[#111A11] text-xs text-[#111A11]/85 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[#4A9413] font-black uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-[#4A9413]" />
                <span>Propel Advantage Factor</span>
              </div>
              <p className="leading-relaxed font-sans-arimo">
                By organizing company research and timing recruiter follow-ups
                within 48 hours, Propel users convert 3.5x more initial
                screenings into final rounds.
              </p>
            </div>
          </div>

          {/* Results Outcome Card */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#111A11] text-[#F9E5E5] border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#4A9413] relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black uppercase tracking-wider text-[#111A11] bg-[#EEFF2B] px-3 py-1 border-2 border-[#111A11]">
                  Career Trajectory
                </span>
                <span className="text-xs text-[#F9E5E5]/70 font-mono">
                  30-Day Outlook
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 my-5">
                <div className="p-4 bg-[#182418] border-2 border-[#2D452D]">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-[#F9E5E5]/60">
                    Monthly Screens
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-[#EEFF2B] font-serif-merriweather mt-1">
                    {propelMonthlyScreens} Screens
                  </div>
                  <span className="text-[10px] text-[#4A9413] font-bold">
                    vs {standardMonthlyScreens} spreadsheets
                  </span>
                </div>

                <div className="p-4 bg-[#182418] border-2 border-[#2D452D]">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-[#F9E5E5]/60">
                    Simultaneous Offers
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-[#F9E5E5] font-serif-merriweather mt-1">
                    {propelProjectedOffers} Offers
                  </div>
                  <span className="text-[10px] text-[#EEFF2B] font-bold">
                    Max Negotiation Leverage
                  </span>
                </div>
              </div>

              {/* Major Negotiation Lift Highlight */}
              <div className="p-4 bg-[#182418] border-2 border-[#EEFF2B] shadow-[4px_4px_0px_0px_#EEFF2B] my-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F9E5E5]/80">
                    Projected Offer Negotiation Uplift
                  </span>
                  <Award className="w-4 h-4 text-[#EEFF2B]" />
                </div>
                <div className="text-3xl font-black text-[#EEFF2B] font-mono mt-1">
                  +${estimatedNegotiationLift.toLocaleString()}{" "}
                  <span className="text-sm font-sans-arimo font-normal text-[#F9E5E5]/80">
                    / year
                  </span>
                </div>
                <p className="text-[11px] text-[#F9E5E5]/70 mt-1">
                  Candidates with concurrent offers capture on average 12-18%
                  higher initial compensation packages.
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-[#F9E5E5]/80 py-2 border-t border-[#2D452D]">
                <span className="uppercase font-bold tracking-wider">
                  Est. Time to Signed Offer:
                </span>
                <span className="font-black text-sm text-[#EEFF2B]">
                  {estimatedDaysToOffer} Days
                </span>
              </div>
            </div>

            <button
              type="button"
              id="calc-claim-plan-btn"
              onClick={onOpenSignUp}
              className="mt-6 w-full py-3.5 px-4 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#EEFF2B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none border-2 border-[#111A11] cursor-pointer transition-all"
            >
              <span>Unlock This Pipeline For Free →</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
