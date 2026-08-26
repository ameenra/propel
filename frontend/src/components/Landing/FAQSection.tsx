import { ChevronDown } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import type React from "react"
import { useState } from "react"
import type { FAQItem } from "./types"

const faqs: FAQItem[] = [
  {
    category: "general",
    question:
      "How is Propel different from a standard spreadsheet or Notion table?",
    answer:
      "Spreadsheets require manual data entry, formatting, and lack automated recruiter follow-up timers, browser auto-saving, and real-time total compensation calculators. Propel is built specifically for candidate success with 1-click ATS scraping and offer negotiation support.",
  },
  {
    category: "features",
    question: "How does the Chrome Extension auto-save job descriptions?",
    answer:
      "When you are viewing any job listing on LinkedIn, Indeed, Greenhouse, Lever, Ashby, or Workday, the Propel extension detects the role title, company name, salary range, and job description with a single click and sends it directly to your workspace.",
  },
  {
    category: "general",
    question: "Can I import my existing spreadsheet or Notion tracker?",
    answer:
      "Yes! Propel supports 1-click CSV and XLSX import. You can upload your current job list, and our smart column mapper will automatically organize your applications into your new pipeline in seconds.",
  },
  {
    category: "privacy",
    question: "Is my application data and salary information private?",
    answer:
      "Absolutely. We do not sell your personal data, job search activity, or compensation notes to employers or recruiters. Your career search remains 100% private and confidential.",
  },
  {
    category: "pricing",
    question: "Is the Free Forever tier really free?",
    answer:
      "Yes! You can track up to 40 active applications, use the web extension, and manage your Kanban board completely free without ever entering a credit card.",
  },
]

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-[#111A11] text-[#F9E5E5] border-t-2 border-[#111A11] relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#4A9413] border-2 border-[#EEFF2B] shadow-[3px_3px_0px_0px_#EEFF2B] text-xs font-black uppercase tracking-wider text-[#EEFF2B] mb-4">
            <span className="w-2 h-2 bg-[#EEFF2B] rotate-45" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#F9E5E5] font-serif-merriweather">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#F9E5E5]/70 font-sans-arimo">
            Everything you need to know about setting up and accelerating your
            search on Propel.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.question}
                className={`border-2 transition-all ${
                  isOpen
                    ? "bg-[#182418] border-[#EEFF2B] shadow-[6px_6px_0px_0px_#EEFF2B]"
                    : "bg-[#182418] border-[#2D452D] hover:border-[#4A9413] shadow-[3px_3px_0px_0px_#111A11]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
                >
                  <span className="text-base sm:text-lg font-black text-[#F9E5E5] font-sans-arimo">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 flex items-center justify-center border-2 border-[#111A11] shrink-0 transition-transform duration-200 ${isOpen ? "bg-[#EEFF2B] text-[#111A11] rotate-180" : "bg-[#111A11] text-[#EEFF2B]"}`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 pt-2 text-sm sm:text-base text-[#F9E5E5]/80 font-sans-arimo leading-relaxed border-t-2 border-[#2D452D]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
