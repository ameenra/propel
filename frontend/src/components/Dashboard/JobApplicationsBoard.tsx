import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  ArrowLeft,
  ArrowRight,
  Edit,
  Eye,
  FileText,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react"
import type React from "react"
import { useMemo, useState } from "react"

import {
  type ApplicationStage,
  type JobApplicationPublic,
  JobapplicationsService,
} from "@/client"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import useCustomToast from "@/hooks/useCustomToast"
import { AddJobApplication } from "./AddJobApplication"
import { DeleteJobApplication } from "./DeleteJobApplication"
import { EditJobApplication } from "./EditJobApplication"
import { JobDetailsModal } from "./JobDetailsModal"

interface JobApplicationsBoardProps {
  applications: JobApplicationPublic[]
}

const STAGES: ApplicationStage[] = [
  "Waiting",
  "Scheduled",
  "Interviewed",
  "Accepted",
]

export const JobApplicationsBoard: React.FC<JobApplicationsBoardProps> = ({
  applications,
}) => {
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const [searchTerm, setSearchTerm] = useState("")
  const [stageFilter, setStageFilter] = useState<string>("ALL")
  const [selectedApp, setSelectedApp] = useState<JobApplicationPublic | null>(
    null,
  )
  const [editingApp, setEditingApp] = useState<JobApplicationPublic | null>(
    null,
  )
  const [deletingApp, setDeletingApp] = useState<JobApplicationPublic | null>(
    null,
  )

  const stageMutation = useMutation({
    mutationFn: ({ id, stage }: { id: string; stage: ApplicationStage }) =>
      JobapplicationsService.updateJobapplication({
        path: { id },
        body: { stage },
      }),
    onSuccess: (res) => {
      showSuccessToast(
        `${res.data.company_name} is now in "${res.data.stage}"`,
        "Stage Updated",
      )
      queryClient.invalidateQueries({ queryKey: ["jobapplications"] })
    },
    onError: () => {
      showErrorToast("Failed to update application stage")
    },
  })

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const query = searchTerm.toLowerCase().trim()
      const matchesSearch =
        !query ||
        app.company_name.toLowerCase().includes(query) ||
        (app.description || "").toLowerCase().includes(query) ||
        (app.salary || "").toLowerCase().includes(query)

      const matchesStage =
        stageFilter === "ALL" || (app.stage || "Waiting") === stageFilter

      return matchesSearch && matchesStage
    })
  }, [applications, searchTerm, stageFilter])

  const columns = [
    {
      stage: "Waiting" as ApplicationStage,
      title: "Target / In Queue",
      subtitle: "Saved or outreach sent",
      progress: "25%",
      headerBg: "bg-[#182418] text-[#F9E5E5]",
      badgeBg: "bg-[#2D452D] text-[#EEFF2B]",
      accentBorder: "border-[#111A11]",
      cardShadow: "shadow-[3px_3px_0px_0px_#111A11]",
    },
    {
      stage: "Scheduled" as ApplicationStage,
      title: "Screens & Loops",
      subtitle: "Recruiter & tech screens",
      progress: "50%",
      headerBg: "bg-[#1E3A8A] text-white",
      badgeBg: "bg-[#3B82F6] text-white",
      accentBorder: "border-[#111A11]",
      cardShadow: "shadow-[3px_3px_0px_0px_#3B82F6]",
    },
    {
      stage: "Interviewed" as ApplicationStage,
      title: "Final Rounds",
      subtitle: "Onsites & leadership interviews",
      progress: "75%",
      headerBg: "bg-[#78350F] text-amber-100",
      badgeBg: "bg-[#F59E0B] text-[#111A11]",
      accentBorder: "border-[#111A11]",
      cardShadow: "shadow-[3px_3px_0px_0px_#F59E0B]",
    },
    {
      stage: "Accepted" as ApplicationStage,
      title: "Offers Received 🎉",
      subtitle: "Ready to negotiate & sign",
      progress: "100%",
      headerBg: "bg-[#111A11] text-[#EEFF2B]",
      badgeBg: "bg-[#4A9413] text-[#EEFF2B]",
      accentBorder: "border-[#4A9413]",
      cardShadow: "shadow-[4px_4px_0px_0px_#4A9413]",
    },
  ]

  const getNextStage = (current: ApplicationStage): ApplicationStage | null => {
    const idx = STAGES.indexOf(current)
    if (idx !== -1 && idx < STAGES.length - 1) {
      return STAGES[idx + 1]
    }
    return null
  }

  const getPrevStage = (current: ApplicationStage): ApplicationStage | null => {
    const idx = STAGES.indexOf(current)
    if (idx > 0) {
      return STAGES[idx - 1]
    }
    return null
  }

  const parseRole = (desc?: string | null) => {
    if (!desc) return "Software Engineering"
    const firstLine = desc.split("\n")[0]
    if (firstLine.startsWith("Role: ")) {
      return firstLine.replace("Role: ", "").trim()
    }
    return firstLine.slice(0, 32)
  }

  const parseNotesPreview = (desc?: string | null) => {
    if (!desc) return null
    const lines = desc.split("\n").filter((l) => !l.startsWith("Role: "))
    if (lines.length === 0) return null
    return lines.join(" ").slice(0, 75)
  }

  return (
    <div className="space-y-5 font-sans-arimo">
      {/* Top Search & Controls Bar */}
      <div className="p-4 bg-white border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-80 flex items-center">
            <Search className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
            <input
              type="text"
              placeholder="Search companies, roles, notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-xs text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/30 font-sans-arimo"
            />
          </div>

          {/* Quick Stage Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto py-1">
            <button
              type="button"
              onClick={() => setStageFilter("ALL")}
              className={`px-2.5 py-1 text-[11px] font-black uppercase tracking-wider border-2 cursor-pointer transition-all ${
                stageFilter === "ALL"
                  ? "bg-[#111A11] text-[#EEFF2B] border-[#111A11] shadow-[2px_2px_0px_0px_#4A9413]"
                  : "bg-white text-[#111A11] border-[#111A11]/30 hover:border-[#111A11]"
              }`}
            >
              All ({applications.length})
            </button>
            {STAGES.map((stg) => {
              const count = applications.filter(
                (a) => (a.stage || "Waiting") === stg,
              ).length
              return (
                <button
                  key={stg}
                  type="button"
                  onClick={() => setStageFilter(stg)}
                  className={`px-2.5 py-1 text-[11px] font-black uppercase tracking-wider border-2 cursor-pointer transition-all whitespace-nowrap ${
                    stageFilter === stg
                      ? "bg-[#111A11] text-[#EEFF2B] border-[#111A11] shadow-[2px_2px_0px_0px_#4A9413]"
                      : "bg-white text-[#111A11]/80 border-[#111A11]/30 hover:border-[#111A11]"
                  }`}
                >
                  {stg} ({count})
                </button>
              )
            })}
          </div>
        </div>

        <AddJobApplication />
      </div>

      {/* Kanban Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
        {columns.map((col) => {
          const colApps = filteredApplications.filter(
            (a) => (a.stage || "Waiting") === col.stage,
          )

          return (
            <div
              key={col.stage}
              className={`bg-white border-2 ${col.accentBorder} shadow-[6px_6px_0px_0px_#111A11] flex flex-col`}
            >
              {/* Column Header */}
              <div
                className={`p-4 border-b-2 border-[#111A11] ${col.headerBg}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-black uppercase tracking-wider font-sans-arimo">
                      {col.title}
                    </h4>
                    <span
                      className={`text-xs font-mono font-black px-2 py-0.5 border border-[#111A11] ${col.badgeBg}`}
                    >
                      {colApps.length}
                    </span>
                  </div>

                  <AddJobApplication
                    defaultStage={col.stage}
                    triggerButton={
                      <button
                        type="button"
                        className="p-1.5 bg-[#EEFF2B] text-[#111A11] border border-[#111A11] hover:bg-white transition-all shadow-[1px_1px_0px_0px_#111A11] cursor-pointer"
                        title={`Add application to ${col.stage}`}
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                    }
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] opacity-80 font-sans-arimo">
                  <span>{col.subtitle}</span>
                  <span className="font-mono font-bold">
                    {col.progress} Pipeline
                  </span>
                </div>

                {/* Progress Mini Bar */}
                <div className="w-full bg-[#111A11]/30 h-1.5 border border-[#111A11]/50 mt-2.5 overflow-hidden">
                  <div
                    className="bg-[#EEFF2B] h-full transition-all duration-300"
                    style={{ width: col.progress }}
                  />
                </div>
              </div>

              {/* Cards Stream Container */}
              <div className="p-3 space-y-3 min-h-[260px] max-h-[70vh] overflow-y-auto bg-[#F9E5E5]/25">
                {colApps.length === 0 ? (
                  <div className="py-12 px-4 text-center border-2 border-dashed border-[#111A11]/25 bg-white/70">
                    <p className="text-xs text-[#111A11]/60 font-bold font-sans-arimo">
                      No roles in {col.stage}
                    </p>
                    <div className="mt-3">
                      <AddJobApplication
                        defaultStage={col.stage}
                        triggerButton={
                          <button
                            type="button"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#4A9413] text-[#EEFF2B] border border-[#111A11] text-[11px] font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                          >
                            <Plus className="w-3 h-3 stroke-[3]" />
                            <span>Add Application</span>
                          </button>
                        }
                      />
                    </div>
                  </div>
                ) : (
                  colApps.map((app) => {
                    const next = getNextStage(app.stage as ApplicationStage)
                    const prev = getPrevStage(app.stage as ApplicationStage)
                    const roleTitle = parseRole(app.description)
                    const notesPreview = parseNotesPreview(app.description)

                    return (
                      <div
                        key={app.id}
                        className="p-4 bg-white border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] hover:shadow-[5px_5px_0px_0px_#4A9413] hover:-translate-y-0.5 transition-all group relative"
                      >
                        {/* Company & Role Header */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <button
                            type="button"
                            onClick={() => setSelectedApp(app)}
                            className="flex items-start gap-2.5 text-left cursor-pointer flex-1 min-w-0"
                          >
                            <div className="w-8 h-8 bg-[#4A9413] border border-[#111A11] text-[#EEFF2B] font-black text-sm font-serif-merriweather flex items-center justify-center shrink-0 shadow-[1px_1px_0px_0px_#111A11]">
                              {app.company_name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <h5 className="text-sm font-black text-[#111A11] truncate group-hover:text-[#4A9413] transition-colors leading-tight">
                                {app.company_name}
                              </h5>
                              <p className="text-xs text-[#111A11]/70 font-bold truncate mt-0.5">
                                {roleTitle}
                              </p>
                            </div>
                          </button>

                          {/* Card Dropdown Menu */}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button
                                type="button"
                                className="p-1 text-[#111A11]/40 hover:text-[#111A11] hover:bg-[#F9E5E5] border border-transparent hover:border-[#111A11] transition-all cursor-pointer"
                                title="Application Options"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                              align="end"
                              className="bg-white border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11] !rounded-none min-w-44 font-sans-arimo"
                            >
                              <DropdownMenuLabel className="text-[10px] font-black uppercase text-[#111A11]/60 tracking-wider">
                                Quick Stage Jump
                              </DropdownMenuLabel>
                              {STAGES.map((stg) => (
                                <DropdownMenuItem
                                  key={stg}
                                  onClick={() =>
                                    stageMutation.mutate({
                                      id: app.id,
                                      stage: stg,
                                    })
                                  }
                                  className={`cursor-pointer text-xs font-bold py-1.5 !rounded-none ${
                                    app.stage === stg
                                      ? "bg-[#EEFF2B] text-[#111A11]"
                                      : "hover:bg-[#F9E5E5]"
                                  }`}
                                >
                                  <span>Move to {stg}</span>
                                </DropdownMenuItem>
                              ))}
                              <DropdownMenuSeparator className="bg-[#111A11]/20" />
                              <DropdownMenuItem
                                onClick={() => setSelectedApp(app)}
                                className="cursor-pointer text-xs font-bold py-1.5 !rounded-none hover:bg-[#F9E5E5]"
                              >
                                <Eye className="w-3.5 h-3.5 mr-2 text-[#4A9413]" />
                                <span>View Details</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => setEditingApp(app)}
                                className="cursor-pointer text-xs font-bold py-1.5 !rounded-none hover:bg-[#F9E5E5]"
                              >
                                <Edit className="w-3.5 h-3.5 mr-2 text-[#111A11]" />
                                <span>Edit Application</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => setDeletingApp(app)}
                                className="cursor-pointer text-xs font-bold py-1.5 !rounded-none text-red-600 hover:bg-red-500 hover:text-white"
                              >
                                <Trash2 className="w-3.5 h-3.5 mr-2" />
                                <span>Delete</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        {/* Notes Preview (If Any) */}
                        {notesPreview && (
                          <button
                            type="button"
                            onClick={() => setSelectedApp(app)}
                            className="w-full text-left mb-3 p-2 bg-[#F9E5E5]/40 border border-[#111A11]/15 text-[11px] text-[#111A11]/80 leading-relaxed cursor-pointer hover:bg-[#F9E5E5] transition-colors block"
                          >
                            <div className="flex items-center gap-1 text-[10px] font-bold text-[#4A9413] uppercase tracking-wider mb-0.5">
                              <FileText className="w-3 h-3" />
                              <span>Notes Excerpt</span>
                            </div>
                            <p className="line-clamp-2">{notesPreview}...</p>
                          </button>
                        )}

                        {/* Salary & Action Controls */}
                        <div className="pt-2.5 border-t border-[#111A11]/15 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedApp(app)}
                            className="cursor-pointer text-left inline-flex items-center gap-1"
                          >
                            {app.salary ? (
                              <span className="text-[11px] font-black text-[#111A11] font-mono bg-[#EEFF2B] px-2 py-0.5 border border-[#111A11] shadow-[1px_1px_0px_0px_#111A11]">
                                {app.salary}
                              </span>
                            ) : (
                              <span className="text-[11px] text-[#111A11]/50 font-medium">
                                Comp TBD
                              </span>
                            )}
                          </button>

                          {/* Quick Advance / Back Buttons */}
                          <div className="flex items-center gap-1">
                            {prev && (
                              <button
                                type="button"
                                onClick={() =>
                                  stageMutation.mutate({
                                    id: app.id,
                                    stage: prev,
                                  })
                                }
                                disabled={stageMutation.isPending}
                                className="p-1.5 bg-white hover:bg-[#F9E5E5] text-[#111A11] border border-[#111A11] text-[10px] font-bold cursor-pointer shadow-[1px_1px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                                title={`Move back to ${prev}`}
                              >
                                <ArrowLeft className="w-3 h-3" />
                              </button>
                            )}
                            {next && (
                              <button
                                type="button"
                                onClick={() =>
                                  stageMutation.mutate({
                                    id: app.id,
                                    stage: next,
                                  })
                                }
                                disabled={stageMutation.isPending}
                                className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] border border-[#111A11] text-[10px] font-black uppercase tracking-wider cursor-pointer shadow-[2px_2px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                                title={`Advance to ${next}`}
                              >
                                <span>Advance</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            )}
                            {app.stage === "Accepted" && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#EEFF2B] text-[#111A11] border border-[#111A11] text-[10px] font-black uppercase">
                                <Sparkles className="w-3 h-3 text-[#4A9413]" />
                                Offer Won
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Selected Job Details Modal */}
      {selectedApp && (
        <JobDetailsModal
          application={selectedApp}
          isOpen={!!selectedApp}
          onClose={() => setSelectedApp(null)}
        />
      )}

      {/* Edit Job Modal */}
      {editingApp && (
        <EditJobApplication
          application={editingApp}
          isOpen={!!editingApp}
          onClose={() => setEditingApp(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingApp && (
        <DeleteJobApplication
          application={deletingApp}
          isOpen={!!deletingApp}
          onClose={() => setDeletingApp(null)}
        />
      )}
    </div>
  )
}
