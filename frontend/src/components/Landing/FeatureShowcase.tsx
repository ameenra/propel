import {
  BarChart3,
  Bot,
  CheckCircle2,
  Compass,
  FileText,
  Sparkles,
} from "lucide-react"
import { motion } from "motion/react"
import type React from "react"
import { useState } from "react"

interface FeatureShowcaseProps {
  onOpenSignUp: () => void
}

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({
  onOpenSignUp,
}) => {
  const [activeFeature, setActiveFeature] = useState(0)

  const features = [
    {
      id: "extension",
      title: "1-Click Chrome & Arc Extension",
      badge: "Zero Data Entry",
      description:
        "Found a role on LinkedIn, Greenhouse, Lever, Ashby, or Workday? Click once to auto-extract company, role, salary range, recruiter contact, and tech stack directly to your board.",
      icon: Compass,
      bullets: [
        "Works across 100+ ATS and job boards seamlessly",
        "Auto-captures job descriptions before postings get deleted",
        "Direct LinkedIn recruiter profile linking",
      ],
      previewGraphic: (
        <div className="p-4 rounded-xl bg-[#111A11] border border-[#4A9413]/60 space-y-3 font-sans-arimo">
          <div className="flex items-center justify-between pb-2 border-b border-[#2D452D]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4A9413] animate-pulse" />
              <span className="text-xs font-bold text-[#F9E5E5]">
                Propel Web Clipper
              </span>
            </div>
            <span className="text-[10px] text-[#EEFF2B] bg-[#182418] px-2 py-0.5 rounded">
              Greenhouse Detected
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-[#F9E5E5]/90">
            <div className="flex justify-between">
              <span className="text-[#F9E5E5]/50">Company:</span>
              <span className="font-semibold text-[#F9E5E5]">Anthropic</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#F9E5E5]/50">Position:</span>
              <span className="font-semibold text-[#EEFF2B]">
                Full Stack Systems Eng
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#F9E5E5]/50">Salary:</span>
              <span className="font-mono text-[#EEFF2B]">
                $220,000 – $260,000
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenSignUp}
            className="w-full py-2 rounded-lg bg-[#4A9413] text-[#F9E5E5] text-xs font-bold shadow cursor-pointer hover:bg-[#58b017]"
          >
            ✓ Auto-Saved to "Applied" Column
          </button>
        </div>
      ),
    },
    {
      id: "ai-copilot",
      title: "Recruiter Follow-up & Cold Outreach Engine",
      badge: "Smart Communication",
      description:
        "Never wonder what to say after an interview or recruiter screening. Propel generates tailored 48-hour follow-ups referencing your specific talking points.",
      icon: Bot,
      bullets: [
        "Personalized thank-you notes referencing interview questions",
        "Polite timeline inquiries that prevent getting ghosted",
        "Competitive offer notification templates to speed up other loops",
      ],
      previewGraphic: (
        <div className="p-4 rounded-xl bg-[#111A11] border border-[#2D452D] space-y-2.5">
          <div className="text-xs font-bold text-[#EEFF2B] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#EEFF2B]" /> AI Follow-up
            Draft
          </div>
          <div className="p-3 rounded-lg bg-[#182418] text-[11px] text-[#F9E5E5]/85 leading-relaxed border border-[#2D452D]">
            "Hi David — Thanks for the thoughtful discussion today on Figma's
            canvas performance challenges. I loved diving into WebGL shaders and
            would be thrilled to contribute to the team's Q4 roadmap..."
          </div>
          <div className="flex justify-between items-center text-[10px] text-[#4A9413] font-medium pt-1">
            <span>Ready to 1-click send via Gmail / Outlook</span>
            <span className="text-[#EEFF2B]">High Engagement Score 98%</span>
          </div>
        </div>
      ),
    },
    {
      id: "offer-matrix",
      title: "Total Compensation & Offer Comparator",
      badge: "Negotiation Leverage",
      description:
        "Convert base salary, RSUs, sign-on bonuses, performance targets, and 401k matches into an apples-to-apples annualized total compensation chart.",
      icon: BarChart3,
      bullets: [
        "Vesting schedule simulator (4-yr backloaded vs standard)",
        "Remote cost-of-living tax adjustment calculators",
        "Propel AI counter-offer recommendations with exact scripts",
      ],
      previewGraphic: (
        <div className="p-4 rounded-xl bg-[#111A11] border border-[#EEFF2B]/50 space-y-3">
          <div className="text-xs font-bold text-[#F9E5E5] flex justify-between">
            <span>Offer Comp Comparison</span>
            <span className="text-[#EEFF2B] font-mono">$295k vs $270k</span>
          </div>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[11px] text-[#F9E5E5]/70 mb-1">
                <span>Stripe (Year 1 Total)</span>
                <span className="font-mono text-[#EEFF2B] font-bold">
                  $295,000
                </span>
              </div>
              <div className="w-full bg-[#182418] h-2.5 rounded-full overflow-hidden flex">
                <div className="bg-[#4A9413] w-[65%]" title="Base $210k" />
                <div className="bg-[#EEFF2B] w-[25%]" title="RSUs $70k" />
                <div className="bg-white w-[10%]" title="Signon $15k" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-[#F9E5E5]/70 mb-1">
                <span>Figma (Year 1 Total)</span>
                <span className="font-mono text-[#F9E5E5] font-bold">
                  $270,000
                </span>
              </div>
              <div className="w-full bg-[#182418] h-2.5 rounded-full overflow-hidden flex">
                <div className="bg-[#4A9413] w-[60%]" />
                <div className="bg-[#EEFF2B] w-[30%]" />
                <div className="bg-white w-[10%]" />
              </div>
            </div>
          </div>
          <div className="text-[10px] text-center text-[#EEFF2B] font-semibold">
            Negotiation advice: Counter with Stripe's $15k sign-on bonus at
            Figma
          </div>
        </div>
      ),
    },
    {
      id: "vault",
      title: "Company Vault & Interview Cheat Sheets",
      badge: "Preparation Hub",
      description:
        "Keep all your notes, STAR method stories, system design diagrams, and interviewer backgrounds structured in one secure place.",
      icon: FileText,
      bullets: [
        "Dedicated notes doc for every single stage of the process",
        "Pre-populated company culture and leadership principles",
        "Smart audio interview transcription integration",
      ],
      previewGraphic: (
        <div className="p-4 rounded-xl bg-[#111A11] border border-[#2D452D] space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F9E5E5]">
            <FileText className="w-3.5 h-3.5 text-[#4A9413]" /> Airbnb — System
            Design Notes
          </div>
          <div className="p-2.5 rounded-lg bg-[#182418] text-[11px] text-[#F9E5E5]/80 font-mono space-y-1">
            <p className="text-[#EEFF2B]"># Key Talking Points:</p>
            <p>• Distributed reservation locking with Redis</p>
            <p>• Eventual consistency for search indexing</p>
            <p>
              • Question for Interviewer: Team's transition to micro-frontends
            </p>
          </div>
        </div>
      ),
    },
  ]

  return (
    <section
      id="features"
      className="py-20 sm:py-28 bg-[#111A11] text-[#F9E5E5] relative border-y-2 border-[#111A11]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#4A9413] border-2 border-[#EEFF2B] shadow-[3px_3px_0px_0px_#EEFF2B] text-xs font-black uppercase tracking-wider text-[#EEFF2B] mb-4">
            <span className="w-2 h-2 bg-[#EEFF2B] rotate-45" />
            <span>Built Specifically For Candidates</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#F9E5E5] font-serif-merriweather">
            Every Weapon You Need to Win <br />
            <span className="text-[#EEFF2B]">the Modern Job Market</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#F9E5E5]/75 font-sans-arimo">
            Designed by engineers and hiring managers who know exactly what
            separates successful applicants from the rest.
          </p>
        </div>

        {/* Feature Interactive Tabs & Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Feature Selector Column */}
          <div className="lg:col-span-6 space-y-3.5">
            {features.map((feat, index) => {
              const Icon = feat.icon
              const isSelected = activeFeature === index
              return (
                <button
                  type="button"
                  key={feat.id}
                  onClick={() => setActiveFeature(index)}
                  className={`w-full text-left p-5 border-2 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#182418] border-[#EEFF2B] shadow-[6px_6px_0px_0px_#EEFF2B] translate-x-1"
                      : "bg-[#111A11] border-[#2D452D] hover:border-[#4A9413] shadow-[3px_3px_0px_0px_#182418]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 border-2 ${
                        isSelected
                          ? "bg-[#EEFF2B] text-[#111A11] border-[#111A11] shadow-[2px_2px_0px_0px_#4A9413]"
                          : "bg-[#182418] text-[#F9E5E5] border-[#2D452D]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base sm:text-lg font-black text-[#F9E5E5]">
                          {feat.title}
                        </h3>
                        <span
                          className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 border ${
                            isSelected
                              ? "bg-[#4A9413] text-[#EEFF2B] border-[#EEFF2B]"
                              : "bg-[#1F301F] text-[#F9E5E5]/70 border-[#2D452D]"
                          }`}
                        >
                          {feat.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#F9E5E5]/70 font-sans-arimo leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right Live Interactive Preview Stage */}
          <div className="lg:col-span-6">
            <motion.div
              key={activeFeature}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="p-6 sm:p-8 bg-[#182418] border-2 border-[#4A9413] shadow-[8px_8px_0px_0px_#4A9413] relative"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b-2 border-[#2D452D]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#EEFF2B] rotate-45" />
                  <span className="text-sm font-black text-[#F9E5E5] uppercase tracking-wider">
                    {features[activeFeature].title}
                  </span>
                </div>
                <span className="text-xs text-[#111A11] bg-[#EEFF2B] px-2 py-0.5 font-bold uppercase font-mono">
                  Live Demo
                </span>
              </div>

              {/* Graphic container */}
              <div className="my-4">
                {features[activeFeature].previewGraphic}
              </div>

              {/* Bullets */}
              <div className="mt-6 pt-5 border-t-2 border-[#2D452D] space-y-2.5">
                {features[activeFeature].bullets.map((b, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F9E5E5]/90 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EEFF2B] shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t-2 border-[#2D452D] flex items-center justify-between">
                <span className="text-xs uppercase font-bold text-[#F9E5E5]/60">
                  Included in Free Tier
                </span>
                <button
                  type="button"
                  onClick={onOpenSignUp}
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#EEFF2B] hover:text-white cursor-pointer"
                >
                  <span>Try Feature Now →</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
