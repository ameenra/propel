import { CheckCircle2, Cpu, TrendingUp, XCircle, Zap } from "lucide-react"
import { motion } from "motion/react"
import type React from "react"

interface KeySuccessPointsProps {
  onOpenSignUp: () => void
}

export const KeySuccessPoints: React.FC<KeySuccessPointsProps> = ({
  onOpenSignUp,
}) => {
  const comparisonItems = [
    {
      feature: "Job Application Logging",
      spreadsheet:
        "Manual copy-pasting title, URL, JD, recruiter name for 30 minutes every day",
      propel:
        "1-click browser extension auto-extracts role, comp, tech stack, and hiring team",
      highlight: true,
    },
    {
      feature: "Interview Follow-ups & Reminders",
      spreadsheet:
        "Forgotten email threads buried in your inbox, losing warm recruiter leads",
      propel:
        "Automated 48-hour follow-up templates & AI recruiter thank-you notes tailored to your talk",
      highlight: false,
    },
    {
      feature: "Offer & Equity Valuation",
      spreadsheet:
        "Confusing napkin math trying to calculate RSUs vs stock options vs tax implications",
      propel:
        "Side-by-side total comp matrix calculating vesting schedules, bonus targets & counter-offers",
      highlight: true,
    },
    {
      feature: "Interview Preparation",
      spreadsheet:
        "Scattered Notion pages, duplicate cheat sheets, lost company research notes",
      propel:
        "Dedicated company vaults with behavioral prep prompts, system design notes, and salary benchmarks",
      highlight: false,
    },
    {
      feature: "Pipeline Momentum & Analytics",
      spreadsheet:
        "Zero visibility into conversion rates or why you get ghosted after screen rounds",
      propel:
        "Real-time velocity analytics showing stage conversion rates and recommended weekly application cadence",
      highlight: true,
    },
  ]

  const pillarCards = [
    {
      icon: Zap,
      title: "Automate 80% of Job Hunt Admin",
      description:
        "Spend your time practicing coding interviews and system design rather than formatting row borders in Excel.",
      stat: "6.5 hrs saved / wk",
      color: "border-[#4A9413]",
    },
    {
      icon: TrendingUp,
      title: "Negotiate with Asymmetric Leverage",
      description:
        "See exact peer compensation percentiles and orchestrate simultaneous offers so companies bid for your talent.",
      stat: "+$28k avg boost",
      color: "border-[#EEFF2B]",
    },
    {
      icon: Cpu,
      title: "AI Recruiter Strategy Copilot",
      description:
        "Generate high-response follow-up emails, salary objection handling scripts, and personalized interview briefs.",
      stat: "4.2x response rate",
      color: "border-[#4A9413]",
    },
  ]

  return (
    <section
      id="success-points"
      className="py-20 sm:py-28 bg-[#F9E5E5] text-[#111A11] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EEFF2B] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] text-xs font-black uppercase tracking-wider text-[#111A11] mb-4">
            <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
            <span>The Propel Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111A11] font-serif-merriweather">
            Why High-Impact Candidates Choose Propel Over Spreadsheets
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#111A11]/75 font-sans-arimo">
            Spreadsheets are built for accounting, not modern high-stakes
            recruitment. Here is how Propel changes your trajectory:
          </p>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {pillarCards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-7 bg-white border-2 border-[#111A11] shadow-[6px_6px_0px_0px_#111A11] hover:shadow-[8px_8px_0px_0px_#4A9413] hover:-translate-y-1 transition-all relative flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 bg-[#111A11] text-[#EEFF2B] flex items-center justify-center mb-5 border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#4A9413]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111A11] font-serif-merriweather mb-2 group-hover:text-[#4A9413] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#111A11]/75 font-sans-arimo leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t-2 border-[#111A11]/15 flex items-center justify-between">
                  <span className="text-xs uppercase font-bold text-[#111A11]/60 tracking-wider">
                    Verified Outcome
                  </span>
                  <span className="text-sm font-black text-[#4A9413] font-mono bg-[#EEFF2B] px-2 py-0.5 border border-[#111A11]">
                    {card.stat}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Interactive Comparison Table */}
        <div className="bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b-2 border-[#111A11] gap-3">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-[#111A11] font-serif-merriweather">
                Side-by-Side Comparison
              </h3>
              <p className="text-xs sm:text-sm text-[#111A11]/70 mt-1 font-sans-arimo">
                How Propel replaces fragile spreadsheet formulas with an
                automated career launchpad
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider">
              <span className="flex items-center gap-1.5 text-red-600">
                <XCircle className="w-4 h-4" /> Spreadsheets
              </span>
              <span className="flex items-center gap-1.5 text-[#4A9413]">
                <CheckCircle2 className="w-4 h-4" /> Propel Platform
              </span>
            </div>
          </div>

          <div className="divide-y divide-[#111A11]/15">
            {comparisonItems.map((item) => (
              <div
                key={item.feature}
                className={`py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center transition-colors ${
                  item.highlight
                    ? "bg-[#EEFF2B]/20 -mx-3 sm:-mx-6 px-3 sm:px-6"
                    : ""
                }`}
              >
                {/* Feature Name */}
                <div className="lg:col-span-3">
                  <span className="text-sm font-bold text-[#111A11] flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
                    {item.feature}
                  </span>
                </div>

                {/* Spreadsheet Column */}
                <div className="lg:col-span-4 p-3.5 bg-red-50/70 border border-red-200 text-xs sm:text-sm text-red-900 flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{item.spreadsheet}</span>
                </div>

                {/* Propel Column */}
                <div className="lg:col-span-5 p-3.5 bg-[#111A11] text-[#F9E5E5] border border-[#111A11] text-xs sm:text-sm font-medium flex items-start gap-2.5 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#EEFF2B] shrink-0 mt-0.5" />
                  <span>{item.propel}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Table CTA */}
          <div className="mt-8 pt-6 border-t-2 border-[#111A11] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#111A11]/75 font-medium text-center sm:text-left">
              Ready to upgrade your search from spreadsheet chaos to confident
              execution?
            </div>
            <button
              type="button"
              id="comparison-cta-btn"
              onClick={onOpenSignUp}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider shadow-[4px_4px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none border-2 border-[#111A11] transition-all cursor-pointer"
            >
              <span>Import Spreadsheets into Propel →</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
