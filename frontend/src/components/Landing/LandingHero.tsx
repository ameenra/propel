import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import type React from "react"
import { useState } from "react"

interface HeroProps {
  onOpenSignUp: (email?: string) => void
  onExploreDemo: () => void
}

export const LandingHero: React.FC<HeroProps> = ({
  onOpenSignUp,
  onExploreDemo,
}) => {
  const [emailInput, setEmailInput] = useState("")
  const [activeTab, setActiveTab] = useState<"tracker" | "offers" | "timeline">(
    "tracker",
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onOpenSignUp(emailInput)
  }

  const keySuccessPoints = [
    {
      stat: "4.2x",
      label: "Faster Interview Velocity",
      description:
        "Structured pipelines double response rates with automated follow-ups.",
      badge: "Proven Stat",
    },
    {
      stat: "$28,400",
      label: "Avg. Offer Negotiation Uplift",
      description:
        "Side-by-side total comp breakdown gives you unbeatable leverage.",
      badge: "Comp Matrix",
    },
    {
      stat: "0",
      label: "Lost Application Threads",
      description:
        "Chrome extension syncs job postings from LinkedIn & Indeed in 1 click.",
      badge: "Auto-Sync",
    },
    {
      stat: "12,400+",
      label: "Careers Propelled",
      description:
        "Engineers, PMs, and designers landing roles at top tier tech companies.",
      badge: "Community",
    },
  ]

  return (
    <section
      id="hero-section"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-[#F9E5E5] text-[#111A11]"
    >
      {/* Ambient background glow elements */}
      <div className="absolute -left-20 top-1/4 w-80 h-80 bg-[#EEFF2B] rounded-full blur-[120px] opacity-40 pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#4A9413]/20 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Grid Pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none -z-10"
        style={{
          backgroundImage: `linear-gradient(#111A11 1px, transparent 1px), linear-gradient(90deg, #111A11 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Artistic Split Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Column: Bold Typography & Action */}
          <div className="lg:col-span-7 flex flex-col justify-center relative z-10">
            {/* Top Announcement Tag */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EEFF2B] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] text-xs font-black uppercase tracking-wider text-[#111A11] w-fit mb-6"
            >
              <span className="w-2.5 h-2.5 bg-[#4A9413] rotate-45" />
              <span>Propel 2.0 Live • AI Offer & Velocity Engine</span>
            </motion.div>

            {/* Massive Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[0.95] font-black tracking-tight text-[#111A11] font-serif-merriweather mb-6"
            >
              Track every lead.
              <br />
              <span className="text-[#4A9413]">Land every dream.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-[#111A11]/80 max-w-xl font-sans-arimo leading-relaxed mb-8"
            >
              The job market is chaotic. Your career search shouldn't be. Join
              50,000+ ambitious professionals using the vibrant career tracker
              designed to turn applications into 6-figure offers.
            </motion.p>

            {/* Direct CTA Form to Sign Up */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4 max-w-xl"
            >
              <form
                onSubmit={handleSubmit}
                id="hero-signup-form"
                className="p-2 bg-white border-2 border-[#111A11] shadow-[6px_6px_0px_0px_#111A11] focus-within:shadow-[8px_8px_0px_0px_#4A9413] transition-all flex flex-col sm:flex-row gap-2"
              >
                <div className="relative flex-1 flex items-center">
                  <input
                    type="email"
                    id="hero-email-input"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your personal or work email..."
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm sm:text-base text-[#111A11] placeholder-[#111A11]/50 focus:outline-none font-medium font-sans-arimo"
                  />
                </div>

                <button
                  type="submit"
                  id="hero-claim-cta-btn"
                  className="bg-[#4A9413] text-[#EEFF2B] px-6 sm:px-8 py-3.5 text-sm sm:text-base font-black uppercase tracking-tight shadow-[3px_3px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2 border-2 border-[#111A11]"
                >
                  <span>Create Free Account →</span>
                </button>
              </form>

              {/* Badges under CTA */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-widest text-[#111A11]/70 font-bold">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
                  No credit card required
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
                  Instant setup
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
                  100% Confidential
                </span>
              </div>

              {/* Social Trust Avatar Stack */}
              <div className="pt-4 flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  <img
                    className="inline-block h-8 w-8 rounded-full border-2 border-[#111A11] object-cover"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                    alt="Job Seeker"
                  />
                  <img
                    className="inline-block h-8 w-8 rounded-full border-2 border-[#111A11] object-cover"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                    alt="Job Seeker"
                  />
                  <img
                    className="inline-block h-8 w-8 rounded-full border-2 border-[#111A11] object-cover"
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                    alt="Job Seeker"
                  />
                  <div className="h-8 w-8 bg-[#EEFF2B] text-[#111A11] font-black text-xs flex items-center justify-center border-2 border-[#111A11]">
                    +12k
                  </div>
                </div>
                <div className="text-xs text-[#111A11]/80 font-medium">
                  <span className="font-black text-[#111A11]">Rated 4.9/5</span>{" "}
                  by candidates hired at{" "}
                  <span className="font-bold text-[#4A9413]">
                    Stripe, Figma, & Airbnb
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: High-Impact Dark Editorial Showcase */}
          <div className="lg:col-span-5 bg-[#111A11] p-6 sm:p-8 md:p-10 flex flex-col justify-center relative overflow-hidden text-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#4A9413]">
            {/* Artistic Watermark Text in background */}
            <div className="absolute top-0 right-0 p-2 pointer-events-none select-none opacity-10">
              <div className="text-[#EEFF2B] text-8xl font-black rotate-90 translate-x-12 translate-y-16 tracking-tighter">
                PROPEL
              </div>
            </div>

            {/* Interactive Tab Controls */}
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#2D452D]">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#EEFF2B]">
                  Live Preview Engine
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab("tracker")}
                    className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeTab === "tracker"
                        ? "bg-[#EEFF2B] text-[#111A11]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    Active
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("offers")}
                    className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeTab === "offers"
                        ? "bg-[#EEFF2B] text-[#111A11]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    Offers
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("timeline")}
                    className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeTab === "timeline"
                        ? "bg-[#EEFF2B] text-[#111A11]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    Prep
                  </button>
                </div>
              </div>

              {/* Active Application Card */}
              {activeTab === "tracker" && (
                <div className="bg-[#F9E5E5] text-[#111A11] p-6 shadow-[-10px_10px_0px_0px_#EEFF2B] border-2 border-[#111A11] space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#4A9413]">
                      Active Application
                    </span>
                    <span className="bg-[#4A9413] text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider">
                      Interviewing
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-serif-merriweather text-[#111A11]">
                      Staff Frontend Eng
                    </h3>
                    <p className="text-sm text-[#111A11]/70 font-medium">
                      Stripe • San Francisco (Hybrid)
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold pt-2 border-t border-[#111A11]/10">
                    <span className="font-mono text-base text-[#4A9413]">
                      $230,000 + $85k RSUs
                    </span>
                    <span className="text-[11px] text-[#111A11]/60">
                      Final loop this Friday
                    </span>
                  </div>
                  <div className="w-full bg-[#111A11]/15 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#4A9413] h-full w-[80%]" />
                  </div>
                </div>
              )}

              {activeTab === "offers" && (
                <div className="bg-[#F9E5E5] text-[#111A11] p-6 shadow-[-10px_10px_0px_0px_#EEFF2B] border-2 border-[#111A11] space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#4A9413]">
                      Counter-Offer Advisor
                    </span>
                    <span className="bg-[#EEFF2B] text-[#111A11] text-[9px] font-black px-2 py-0.5 uppercase">
                      Leveled +18%
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-bold font-serif-merriweather">
                      Stripe vs Figma Benchmark
                    </div>
                    <p className="text-xs text-[#111A11]/75">
                      Leverage Stripe's $15k sign-on bonus to lift Figma's
                      equity tier.
                    </p>
                  </div>
                  <div className="p-2.5 bg-white border border-[#111A11]/20 text-xs font-mono text-[#4A9413] font-bold">
                    Projected Gain: +$16,500/year
                  </div>
                </div>
              )}

              {activeTab === "timeline" && (
                <div className="bg-[#F9E5E5] text-[#111A11] p-6 shadow-[-10px_10px_0px_0px_#EEFF2B] border-2 border-[#111A11] space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#4A9413]">
                      Interview Vault
                    </span>
                    <span className="text-[10px] font-mono text-[#111A11]/60">
                      Tomorrow 2:00 PM
                    </span>
                  </div>
                  <h4 className="text-lg font-bold font-serif-merriweather">
                    Vercel Architecture Loop
                  </h4>
                  <p className="text-xs text-[#111A11]/70">
                    Key STAR stories and system design cheat sheets ready for
                    director round.
                  </p>
                </div>
              )}

              {/* 2-Column Stat Highlight Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#EEFF2B] text-[#111A11] p-5 border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#4A9413]">
                  <div className="text-3xl sm:text-4xl font-black mb-1 tracking-tight font-serif-merriweather">
                    84%
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-wider leading-tight">
                    Higher response
                    <br />
                    rate for users
                  </div>
                </div>
                <div className="border-2 border-[#EEFF2B] p-5 text-[#EEFF2B]">
                  <div className="text-3xl sm:text-4xl font-black mb-1 tracking-tight font-serif-merriweather">
                    12d
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-wider leading-tight text-white/80">
                    Avg. time to
                    <br />
                    first offer
                  </div>
                </div>
              </div>

              {/* Bottom Bullet Highlights */}
              <div className="pt-4 border-t border-[#2D452D] space-y-3">
                <div className="flex items-center space-x-3 text-sm text-white/90">
                  <span className="w-5 h-5 flex items-center justify-center bg-[#4A9413] text-[#EEFF2B] text-[10px] font-bold border border-[#EEFF2B]/30">
                    ✓
                  </span>
                  <span>Automated ATS scraping & salary benchmarking</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-white/90">
                  <span className="w-5 h-5 flex items-center justify-center bg-[#4A9413] text-[#EEFF2B] text-[10px] font-bold border border-[#EEFF2B]/30">
                    ✓
                  </span>
                  <span>Smart interview prep modules & follow-up drafts</span>
                </div>
              </div>

              {/* Explore full demo link */}
              <div className="pt-2 text-right">
                <button
                  type="button"
                  onClick={onExploreDemo}
                  className="text-xs font-bold uppercase tracking-widest text-[#EEFF2B] hover:text-white flex items-center gap-1.5 ml-auto cursor-pointer"
                >
                  <span>Open Full Interactive Board</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Key Success Points Highlight Grid */}
        <div
          id="success-points"
          className="mt-16 sm:mt-24 pt-12 border-t-2 border-[#111A11]"
        >
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-[#4A9413] mb-2">
              Measurable Candidate Outcomes
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111A11] font-serif-merriweather">
              Why serious candidates run their search on Propel
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {keySuccessPoints.map((point, index) => (
              <motion.div
                key={point.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-white border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11] hover:shadow-[6px_6px_0px_0px_#4A9413] hover:-translate-y-1 transition-all group relative"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl sm:text-4xl font-black text-[#111A11] font-serif-merriweather">
                    {point.stat}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#EEFF2B] text-[#111A11] border border-[#111A11]">
                    {point.badge}
                  </span>
                </div>
                <h4 className="text-base font-bold text-[#111A11] group-hover:text-[#4A9413] transition-colors mb-1.5 font-serif-merriweather">
                  {point.label}
                </h4>
                <p className="text-xs sm:text-sm text-[#111A11]/70 leading-relaxed font-sans-arimo">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
