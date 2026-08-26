import type React from "react"
import { PropelLogo } from "./PropelLogo"

interface FooterProps {
  onOpenSignUp: () => void
}

export const LandingFooter: React.FC<FooterProps> = ({ onOpenSignUp }) => {
  return (
    <footer className="bg-[#111A11] border-t-2 border-[#111A11] pt-16 pb-12 text-[#F9E5E5]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b-2 border-[#2D452D]">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <PropelLogo size="lg" showTagline={true} />
            <p className="text-sm text-[#F9E5E5]/70 max-w-sm font-sans-arimo leading-relaxed font-medium">
              The modern operating system for ambitious candidates. Track
              applications, streamline interview prep, and negotiate 6-figure
              offers without spreadsheet chaos.
            </p>
            <div className="flex items-center gap-2 text-xs font-black text-[#EEFF2B] uppercase tracking-wider">
              <span className="w-2.5 h-2.5 bg-[#4A9413] rotate-45" />
              <span>All Systems Operational • 99.99% Uptime</span>
            </div>
          </div>

          {/* Col 2: Product */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#EEFF2B] mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a
                  href="#features"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Kanban Pipeline
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Chrome Extension
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Offer Comparator
                </a>
              </li>
              <li>
                <a
                  href="#calculator"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  ROI Velocity Engine
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Pricing & Free Tier
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Comparisons */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#EEFF2B] mb-4">
              Comparisons
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a
                  href="#success-points"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Propel vs Excel
                </a>
              </li>
              <li>
                <a
                  href="#success-points"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Propel vs Google Sheets
                </a>
              </li>
              <li>
                <a
                  href="#success-points"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Propel vs Notion
                </a>
              </li>
              <li>
                <a
                  href="#success-points"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Propel vs Huntr
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Resources & Trust */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#EEFF2B] mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a
                  href="#testimonials"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Candidate Stories
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Help & FAQs
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSignUp}
                  className="hover:text-[#EEFF2B] text-left cursor-pointer transition-colors"
                >
                  Download Web Clipper
                </button>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-[#EEFF2B] transition-colors"
                >
                  Candidate Privacy Charter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & badges */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F9E5E5]/60 font-semibold gap-4">
          <div>
            © {new Date().getFullYear()} Propel Technologies Inc. All rights
            reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#EEFF2B] cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-[#EEFF2B] cursor-pointer">
              Terms of Service
            </span>
            <span className="hover:text-[#EEFF2B] cursor-pointer">
              Security Standards
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
