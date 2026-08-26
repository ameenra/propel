import { ArrowRight, Clock, Plus, Trash2 } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import type React from "react"
import { useState } from "react"
import type { JobApplication, JobStatus } from "./types"

interface InteractiveTrackerDemoProps {
  onOpenSignUp: () => void
}

const initialApplications: JobApplication[] = [
  {
    id: "job-1",
    company: "Stripe",
    role: "Staff Frontend Engineer",
    location: "San Francisco, CA (Hybrid)",
    salary: "$230,000 + $85k RSUs",
    salaryNum: 230000,
    status: "offer",
    appliedDate: "2026-07-28",
    nextStep: "Offer Acceptance Deadline: Friday 5 PM",
    logoBg: "#635BFF",
    tags: ["React", "TypeScript", "Design Systems"],
    notes:
      "Incredible team. Hiring manager confirmed $15k signing bonus upon request.",
  },
  {
    id: "job-2",
    company: "Figma",
    role: "Senior Product Designer & Eng",
    location: "San Francisco, CA (Remote)",
    salary: "$215,000 + Equity",
    salaryNum: 215000,
    status: "offer",
    appliedDate: "2026-08-02",
    nextStep: "Offer Review Call with VP Product",
    logoBg: "#F24E1E",
    tags: ["Design Systems", "WebGL", "Canvas"],
    notes:
      "Competitive with Stripe package. Great remote stipend & 401k match.",
  },
  {
    id: "job-3",
    company: "Vercel",
    role: "Lead UI Performance Architect",
    location: "Global (Remote)",
    salary: "$205,000",
    salaryNum: 205000,
    status: "interview",
    appliedDate: "2026-08-10",
    nextStep: "Final Executive Loop on Thursday",
    logoBg: "#000000",
    tags: ["Next.js", "Turbopack", "Rust"],
    notes:
      "System architecture interview was very smooth. Review Edge runtime notes.",
  },
  {
    id: "job-4",
    company: "Notion",
    role: "Senior Full Stack Specialist",
    location: "New York, NY",
    salary: "$185,000",
    salaryNum: 185000,
    status: "interview",
    appliedDate: "2026-08-12",
    nextStep: "Technical Deep-Dive with Team",
    logoBg: "#000000",
    tags: ["React", "PostgreSQL", "Collab"],
    notes:
      "Passed initial recruiter screen. Recruiter emphasized CRDT experience.",
  },
  {
    id: "job-5",
    company: "Linear",
    role: "Staff Product Engineer",
    location: "San Francisco, CA",
    salary: "$195,000",
    salaryNum: 195000,
    status: "applied",
    appliedDate: "2026-08-18",
    nextStep: "Recruiter Follow-up queued for tomorrow",
    logoBg: "#5E6AD2",
    tags: ["Desktop", "Electron", "Performance"],
    notes: "Warm referral from Sarah in Product.",
  },
  {
    id: "job-6",
    company: "Airbnb",
    role: "Senior Design Technologist",
    location: "San Francisco, CA",
    salary: "$210,000",
    salaryNum: 210000,
    status: "wishlist",
    appliedDate: "2026-08-20",
    nextStep: "Tailoring portfolio case studies",
    logoBg: "#FF5A5F",
    tags: ["Motion", "Mobile Web", "Design Systems"],
    notes:
      "Position opens next Monday. Connected with design director on LinkedIn.",
  },
]

export const InteractiveTrackerDemo: React.FC<InteractiveTrackerDemoProps> = ({
  onOpenSignUp,
}) => {
  const [applications, setApplications] =
    useState<JobApplication[]>(initialApplications)
  const [selectedJob, setSelectedJob] = useState<JobApplication | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)

  // New job form state
  const [newCompany, setNewCompany] = useState("")
  const [newRole, setNewRole] = useState("")
  const [newSalary, setNewSalary] = useState("")
  const [newStatus, setNewStatus] = useState<JobStatus>("applied")
  const [newLocation, setNewLocation] = useState("Remote")

  const columns: {
    id: JobStatus
    title: string
    color: string
    badgeBg: string
    textHighlight: string
  }[] = [
    {
      id: "wishlist",
      title: "Target Roles",
      color: "border-[#F9E5E5]/40",
      badgeBg: "bg-[#182418]",
      textHighlight: "text-[#F9E5E5]",
    },
    {
      id: "applied",
      title: "Applied / In Queue",
      color: "border-blue-500/50",
      badgeBg: "bg-blue-950/40",
      textHighlight: "text-blue-400",
    },
    {
      id: "interview",
      title: "Interview Stages",
      color: "border-yellow-500/60",
      badgeBg: "bg-yellow-950/40",
      textHighlight: "text-yellow-400",
    },
    {
      id: "offer",
      title: "Offers Received 🎉",
      color: "border-[#EEFF2B]",
      badgeBg: "bg-[#1F301F]",
      textHighlight: "text-[#EEFF2B]",
    },
  ]

  const moveApplication = (id: string, nextStatus: JobStatus) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === id) {
          return { ...app, status: nextStatus }
        }
        return app
      }),
    )
  }

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCompany || !newRole) return

    const newJob: JobApplication = {
      id: `job-${Date.now()}`,
      company: newCompany,
      role: newRole,
      location: newLocation,
      salary: newSalary || "$180,000",
      status: newStatus,
      appliedDate: "Today",
      logoBg: "#4A9413",
      tags: ["New Entry", "Active"],
      notes: "Added via interactive playground",
    }

    setApplications([newJob, ...applications])
    setNewCompany("")
    setNewRole("")
    setNewSalary("")
    setShowAddModal(false)
  }

  const deleteJob = (id: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== id))
    if (selectedJob?.id === id) setSelectedJob(null)
  }

  // Pipeline math
  const totalOffers = applications.filter((a) => a.status === "offer").length
  const activeInterviews = applications.filter(
    (a) => a.status === "interview",
  ).length
  const totalApps = applications.length

  return (
    <section
      id="demo"
      className="py-20 bg-[#111A11] border-y-2 border-[#111A11] relative text-[#F9E5E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EEFF2B] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#4A9413] text-xs font-black uppercase tracking-wider text-[#111A11] mb-3">
              <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
              <span>Interactive Pipeline Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#F9E5E5] font-serif-merriweather tracking-tight">
              Your Entire Career Pipeline, <br />
              <span className="text-[#EEFF2B]">Controlled in Real Time.</span>
            </h2>
            <p className="mt-3 text-base text-[#F9E5E5]/75 max-w-xl font-sans-arimo">
              Try moving cards between stages, inspect offer details, or add a
              target job to see how Propel replaces spreadsheet fatigue.
            </p>
          </div>

          {/* Quick Action Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              id="tracker-add-role-btn"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#182418] hover:bg-[#203020] text-[#EEFF2B] font-bold text-xs uppercase tracking-wider border-2 border-[#4A9413] shadow-[3px_3px_0px_0px_#4A9413] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Job</span>
            </button>

            <button
              type="button"
              id="tracker-save-workspace-btn"
              onClick={onOpenSignUp}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider shadow-[4px_4px_0px_0px_#EEFF2B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none border-2 border-[#111A11] transition-all cursor-pointer"
            >
              <span>Claim Free Board →</span>
            </button>
          </div>
        </div>

        {/* Pipeline Health Scoreboard Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 p-5 bg-[#182418] border-2 border-[#2D452D] shadow-[6px_6px_0px_0px_#111A11]">
          <div className="p-4 bg-[#111A11] border border-[#2D452D]">
            <div className="text-[11px] uppercase font-bold tracking-wider text-[#F9E5E5]/60">
              Active Roles
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#F9E5E5] font-serif-merriweather mt-1">
              {totalApps} Applications
            </div>
          </div>
          <div className="p-4 bg-[#111A11] border border-[#2D452D]">
            <div className="text-[11px] uppercase font-bold tracking-wider text-[#F9E5E5]/60">
              In Interview Loops
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#EEFF2B] font-serif-merriweather mt-1">
              {activeInterviews} Loops
            </div>
          </div>
          <div className="p-4 bg-[#1F301F] border-2 border-[#EEFF2B] shadow-[3px_3px_0px_0px_#EEFF2B]">
            <div className="text-[11px] uppercase font-black tracking-wider text-[#EEFF2B]">
              Top Live Offers
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#EEFF2B] font-serif-merriweather mt-1">
              {totalOffers} ($445k Total)
            </div>
          </div>
          <div className="p-4 bg-[#111A11] border border-[#2D452D]">
            <div className="text-[11px] uppercase font-bold tracking-wider text-[#F9E5E5]/60">
              Response Rate
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#4A9413] font-serif-merriweather mt-1">
              38.4% (Top 5%)
            </div>
          </div>
        </div>

        {/* 4-Column Interactive Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {columns.map((col) => {
            const colApps = applications.filter((app) => app.status === col.id)
            return (
              <div
                key={col.id}
                className={`flex flex-col bg-[#182418] border-2 ${col.id === "offer" ? "border-[#EEFF2B] shadow-[6px_6px_0px_0px_#EEFF2B]" : "border-[#2D452D] shadow-[4px_4px_0px_0px_#111A11]"} p-4 min-h-[480px]`}
              >
                {/* Column Title Bar */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-[#2D452D]">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-black uppercase tracking-wider ${col.textHighlight}`}
                    >
                      {col.title}
                    </span>
                    <span className="text-xs px-2 py-0.5 bg-[#111A11] text-[#F9E5E5] font-mono border border-[#2D452D]">
                      {colApps.length}
                    </span>
                  </div>
                </div>

                {/* Card List */}
                <div className="space-y-3.5 flex-1 overflow-y-auto pr-1">
                  {colApps.map((app) => (
                    <motion.div
                      layout
                      key={app.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className={`p-4 bg-[#111A11] border-2 ${
                        col.id === "offer"
                          ? "border-[#EEFF2B] shadow-[3px_3px_0px_0px_#EEFF2B]"
                          : "border-[#2D452D] hover:border-[#4A9413]"
                      } transition-all duration-150 cursor-pointer group relative`}
                      onClick={() => setSelectedJob(app)}
                    >
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-7 h-7 flex items-center justify-center text-xs font-black text-white border border-white/20"
                            style={{ backgroundColor: app.logoBg }}
                          >
                            {app.company.slice(0, 2)}
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-[#F9E5E5] group-hover:text-[#EEFF2B] transition-colors leading-tight">
                              {app.company}
                            </h4>
                            <p className="text-xs text-[#F9E5E5]/60">
                              {app.location.split(",")[0]}
                            </p>
                          </div>
                        </div>

                        <span className="text-xs font-mono font-black text-[#EEFF2B] bg-[#182418] px-2 py-0.5 border border-[#2D452D]">
                          {app.salary.split("+")[0].trim()}
                        </span>
                      </div>

                      {/* Role Title */}
                      <div className="mt-2.5 text-xs font-bold text-[#F9E5E5]">
                        {app.role}
                      </div>

                      {/* Next Step / Deadline */}
                      {app.nextStep && (
                        <div className="mt-2.5 text-[11px] p-2 bg-[#182418] text-[#F9E5E5]/85 border border-[#2D452D] flex items-center gap-1.5 font-medium">
                          <Clock className="w-3 h-3 text-[#EEFF2B] shrink-0" />
                          <span className="truncate">{app.nextStep}</span>
                        </div>
                      )}

                      {/* Tags */}
                      <div className="mt-3 flex flex-wrap gap-1">
                        {app.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-[#1F301F] text-[#F9E5E5]/70 border border-[#2D452D]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Interactive Stage Mover buttons */}
                      <div className="mt-3 pt-2.5 border-t border-[#2D452D] flex items-center justify-between text-[11px]">
                        <span className="text-[#F9E5E5]/40 text-[10px] uppercase font-bold">
                          Move:
                        </span>
                        <div className="flex items-center gap-1.5">
                          {col.id !== "wishlist" && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                const prev =
                                  col.id === "offer"
                                    ? "interview"
                                    : col.id === "interview"
                                      ? "applied"
                                      : "wishlist"
                                moveApplication(app.id, prev)
                              }}
                              title="Move back"
                              className="px-2 py-0.5 bg-[#182418] text-[#F9E5E5]/70 hover:text-white border border-[#2D452D] hover:border-[#4A9413] cursor-pointer text-xs"
                            >
                              ←
                            </button>
                          )}
                          {col.id !== "offer" && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                const next =
                                  col.id === "wishlist"
                                    ? "applied"
                                    : col.id === "applied"
                                      ? "interview"
                                      : "offer"
                                moveApplication(app.id, next)
                              }}
                              title="Advance stage"
                              className="px-2.5 py-0.5 bg-[#4A9413] text-white hover:bg-[#58b017] font-bold text-xs uppercase cursor-pointer"
                            >
                              Advance →
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {colApps.length === 0 && (
                    <div className="h-32 border-2 border-dashed border-[#2D452D] flex items-center justify-center text-xs text-[#F9E5E5]/40 text-center p-4">
                      Advance applications here
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Job Detail Modal Popup */}
        <AnimatePresence>
          {selectedJob && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-lg rounded-2xl bg-[#182418] border border-[#4A9413] p-6 shadow-2xl relative"
              >
                <div className="flex items-start justify-between pb-4 border-b border-[#2D452D]">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shadow-md"
                      style={{ backgroundColor: selectedJob.logoBg }}
                    >
                      {selectedJob.company.slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#F9E5E5]">
                        {selectedJob.company}
                      </h3>
                      <p className="text-sm text-[#EEFF2B]">
                        {selectedJob.role}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="text-[#F9E5E5]/60 hover:text-white p-1 rounded-lg bg-[#111A11] border border-[#2D452D] cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="my-5 space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-[#111A11] border border-[#2D452D]">
                      <span className="text-xs text-[#F9E5E5]/50">
                        Compensation
                      </span>
                      <p className="text-base font-bold text-[#EEFF2B] font-mono mt-0.5">
                        {selectedJob.salary}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#111A11] border border-[#2D452D]">
                      <span className="text-xs text-[#F9E5E5]/50">
                        Current Stage
                      </span>
                      <p className="text-base font-bold capitalize text-[#F9E5E5] mt-0.5">
                        {selectedJob.status}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#111A11] border border-[#2D452D]">
                    <span className="text-xs text-[#F9E5E5]/50">
                      Candidate Notes & Strategy
                    </span>
                    <p className="text-xs text-[#F9E5E5]/90 mt-1 leading-relaxed">
                      {selectedJob.notes || "No notes added yet."}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2D452D] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => deleteJob(selectedJob.id)}
                    className="inline-flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" /> Delete Card
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedJob(null)
                      onOpenSignUp()
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4A9413] hover:bg-[#58b017] text-white font-semibold text-xs cursor-pointer shadow-md"
                  >
                    <span>Sync to Permanent Account</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Add Job Modal */}
        <AnimatePresence>
          {showAddModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md rounded-2xl bg-[#182418] border border-[#4A9413] p-6 shadow-2xl relative"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#2D452D]">
                  <h3 className="text-lg font-bold text-[#F9E5E5]">
                    Track New Application
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="text-[#F9E5E5]/60 hover:text-white cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleAddJob} className="mt-4 space-y-3">
                  <div>
                    <label
                      htmlFor="new-company-name"
                      className="block text-xs font-semibold text-[#F9E5E5]/80 mb-1"
                    >
                      Company Name
                    </label>
                    <input
                      id="new-company-name"
                      type="text"
                      required
                      placeholder="e.g. OpenAI, Spotify, Uber"
                      value={newCompany}
                      onChange={(e) => setNewCompany(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#111A11] border border-[#2D452D] text-sm text-[#F9E5E5] focus:outline-none focus:border-[#4A9413]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="new-role-title"
                      className="block text-xs font-semibold text-[#F9E5E5]/80 mb-1"
                    >
                      Role Title
                    </label>
                    <input
                      id="new-role-title"
                      type="text"
                      required
                      placeholder="e.g. Senior Software Engineer"
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#111A11] border border-[#2D452D] text-sm text-[#F9E5E5] focus:outline-none focus:border-[#4A9413]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="new-location"
                      className="block text-xs font-semibold text-[#F9E5E5]/80 mb-1"
                    >
                      Location
                    </label>
                    <input
                      id="new-location"
                      type="text"
                      placeholder="e.g. San Francisco, CA (Remote)"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#111A11] border border-[#2D452D] text-sm text-[#F9E5E5] focus:outline-none focus:border-[#4A9413]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="new-salary"
                        className="block text-xs font-semibold text-[#F9E5E5]/80 mb-1"
                      >
                        Target Base Comp
                      </label>
                      <input
                        id="new-salary"
                        type="text"
                        placeholder="e.g. $190,000"
                        value={newSalary}
                        onChange={(e) => setNewSalary(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-[#111A11] border border-[#2D452D] text-sm text-[#F9E5E5] focus:outline-none focus:border-[#4A9413]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="new-status"
                        className="block text-xs font-semibold text-[#F9E5E5]/80 mb-1"
                      >
                        Initial Stage
                      </label>
                      <select
                        id="new-status"
                        value={newStatus}
                        onChange={(e) =>
                          setNewStatus(e.target.value as JobStatus)
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#111A11] border border-[#2D452D] text-sm text-[#F9E5E5] focus:outline-none focus:border-[#4A9413]"
                      >
                        <option value="wishlist">Target / Saved</option>
                        <option value="applied">Applied</option>
                        <option value="interview">Interviewing</option>
                        <option value="offer">Offer Received</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="px-4 py-2 rounded-lg bg-[#111A11] text-xs text-[#F9E5E5]/70 hover:text-white border border-[#2D452D] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#4A9413] hover:bg-[#58b017] text-white text-xs font-semibold cursor-pointer shadow-md"
                    >
                      Add to Pipeline
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
