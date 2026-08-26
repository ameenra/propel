import { Award, DollarSign, Sparkles, TrendingUp } from "lucide-react"
import type React from "react"
import { useState } from "react"

import type { JobApplicationPublic } from "@/client"

interface DashboardRoiCalculatorProps {
  applications: JobApplicationPublic[]
}

export const DashboardRoiCalculator: React.FC<DashboardRoiCalculatorProps> = ({
  applications,
}) => {
  const [weeklyApps, setWeeklyApps] = useState(15)
  const [targetSalary, setTargetSalary] = useState(190000)
  const [concurrentOffers, setConcurrentOffers] = useState(3)

  // Calculations
  const monthlyApps = weeklyApps * 4
  const expectedScreens = Math.round(monthlyApps * 0.22)
  const expectedFinals = Math.round(expectedScreens * 0.45)
  const negotiationUplift = Math.round(
    targetSalary * (0.1 + concurrentOffers * 0.04),
  )
  const projectedTotalComp = targetSalary + negotiationUplift
  const estimatedDaysToOffer = Math.max(16, Math.round(45 - weeklyApps * 0.6))

  return (
    <div className="p-6 sm:p-8 bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] font-sans-arimo">
      {/* Header */}
      <div className="pb-5 mb-6 border-b-2 border-[#111A11] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EEFF2B] border-2 border-[#111A11] text-[11px] font-black uppercase tracking-wider text-[#111A11] mb-2 shadow-[2px_2px_0px_0px_#111A11]">
            <Sparkles className="w-3.5 h-3.5 text-[#4A9413]" />
            <span>Negotiation & Velocity Engine</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#111A11] font-serif-merriweather">
            Pipeline ROI & Negotiation Leverage
          </h3>
          <p className="text-xs text-[#111A11]/70 font-semibold mt-1">
            Simulate your interview pipeline conversion and counter-offer
            multiplier
          </p>
        </div>

        <div className="px-3.5 py-2 bg-[#182418] text-[#EEFF2B] border-2 border-[#111A11] text-xs font-mono font-bold shadow-[2px_2px_0px_0px_#4A9413]">
          {applications.length} Roles Active
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sliders Column */}
        <div className="lg:col-span-6 space-y-6">
          {/* Slider 1: Weekly Pace */}
          <div className="p-4 bg-[#F9E5E5]/50 border-2 border-[#111A11]">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="roi-weekly-apps"
                className="text-xs uppercase font-black tracking-wider text-[#111A11]"
              >
                Weekly Target Applications
              </label>
              <span className="text-xs font-mono font-black bg-[#EEFF2B] px-2.5 py-1 border border-[#111A11]">
                {weeklyApps} / week
              </span>
            </div>
            <input
              id="roi-weekly-apps"
              type="range"
              min="5"
              max="40"
              step="1"
              value={weeklyApps}
              onChange={(e) => setWeeklyApps(Number(e.target.value))}
              className="w-full h-2 bg-[#F9E5E5] border border-[#111A11] appearance-none cursor-pointer accent-[#4A9413]"
            />
            <div className="flex justify-between text-[10px] text-[#111A11]/60 font-bold mt-1">
              <span>Selective (5)</span>
              <span>Sprint (40)</span>
            </div>
          </div>

          {/* Slider 2: Target Base Salary */}
          <div className="p-4 bg-[#F9E5E5]/50 border-2 border-[#111A11]">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="roi-target-salary"
                className="text-xs uppercase font-black tracking-wider text-[#111A11]"
              >
                Target Base Compensation
              </label>
              <span className="text-xs font-mono font-black bg-[#EEFF2B] px-2.5 py-1 border border-[#111A11]">
                ${(targetSalary / 1000).toFixed(0)}k / year
              </span>
            </div>
            <input
              id="roi-target-salary"
              type="range"
              min="100000"
              max="400000"
              step="5000"
              value={targetSalary}
              onChange={(e) => setTargetSalary(Number(e.target.value))}
              className="w-full h-2 bg-[#F9E5E5] border border-[#111A11] appearance-none cursor-pointer accent-[#4A9413]"
            />
            <div className="flex justify-between text-[10px] text-[#111A11]/60 font-bold mt-1">
              <span>$100,000</span>
              <span>$400,000+</span>
            </div>
          </div>

          {/* Slider 3: Concurrent Offers */}
          <div className="p-4 bg-[#F9E5E5]/50 border-2 border-[#111A11]">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="roi-concurrent-offers"
                className="text-xs uppercase font-black tracking-wider text-[#111A11]"
              >
                Target Concurrent Offers
              </label>
              <span className="text-xs font-mono font-black bg-[#EEFF2B] px-2.5 py-1 border border-[#111A11]">
                {concurrentOffers} Offers
              </span>
            </div>
            <input
              id="roi-concurrent-offers"
              type="range"
              min="1"
              max="5"
              step="1"
              value={concurrentOffers}
              onChange={(e) => setConcurrentOffers(Number(e.target.value))}
              className="w-full h-2 bg-[#F9E5E5] border border-[#111A11] appearance-none cursor-pointer accent-[#4A9413]"
            />
            <div className="flex justify-between text-[10px] text-[#111A11]/60 font-bold mt-1">
              <span>1 Offer</span>
              <span>5 Simultaneous</span>
            </div>
          </div>
        </div>

        {/* Projection Outputs Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 bg-[#111A11] text-[#F9E5E5] border-2 border-[#111A11] shadow-[6px_6px_0px_0px_#4A9413]">
            <div className="text-xs font-black uppercase tracking-wider text-[#EEFF2B] mb-2 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#EEFF2B]" /> Expected
              Counter-Offer Package
            </div>

            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl sm:text-5xl font-black text-[#EEFF2B] font-serif-merriweather">
                ${projectedTotalComp.toLocaleString()}
              </span>
              <span className="text-xs text-[#F9E5E5]/70 font-mono">
                / year total
              </span>
            </div>

            <div className="space-y-3 pt-4 border-t-2 border-[#2D452D] text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#F9E5E5]/70">Baseline Base Comp:</span>
                <span className="font-mono font-bold">
                  ${targetSalary.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#EEFF2B] font-bold">
                  Multi-Offer Negotiation Lift:
                </span>
                <span className="font-mono font-black text-[#EEFF2B]">
                  +${negotiationUplift.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#F9E5E5]/70">
                  Estimated Time to Signed Offer:
                </span>
                <span className="font-mono font-bold text-[#4A9413]">
                  ~{estimatedDaysToOffer} days
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 bg-white border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11]">
              <div className="text-[10px] font-black uppercase text-[#111A11]/60 mb-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#4A9413]" /> Monthly
                Phone Screens
              </div>
              <div className="text-2xl font-black text-[#111A11] font-serif-merriweather">
                ~{expectedScreens} screens
              </div>
            </div>

            <div className="p-4 bg-white border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11]">
              <div className="text-[10px] font-black uppercase text-[#111A11]/60 mb-1 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-[#4A9413]" /> Final
                Onsite Loops
              </div>
              <div className="text-2xl font-black text-[#111A11] font-serif-merriweather">
                ~{expectedFinals} onsites
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
