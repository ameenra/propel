import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Calendar,
  Edit,
  Eye,
  Filter,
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
import useCustomToast from "@/hooks/useCustomToast"
import { AddJobApplication } from "./AddJobApplication"
import { DeleteJobApplication } from "./DeleteJobApplication"
import { EditJobApplication } from "./EditJobApplication"
import { JobDetailsModal } from "./JobDetailsModal"

interface JobApplicationsTableProps {
  applications: JobApplicationPublic[]
}

type SortField = "company_name" | "stage" | "salary" | "created_at"
type SortOrder = "asc" | "desc"

const STAGES: ApplicationStage[] = [
  "Waiting",
  "Scheduled",
  "Interviewed",
  "Accepted",
]

export const JobApplicationsTable: React.FC<JobApplicationsTableProps> = ({
  applications,
}) => {
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const [searchTerm, setSearchTerm] = useState("")
  const [stageFilter, setStageFilter] = useState<string>("ALL")
  const [sortField, setSortField] = useState<SortField>("created_at")
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")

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
        `${res.data.company_name} stage updated to "${res.data.stage}"`,
        "Stage Updated",
      )
      queryClient.invalidateQueries({ queryKey: ["jobapplications"] })
    },
    onError: () => {
      showErrorToast("Failed to update application stage")
    },
  })

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortOrder("asc")
    }
  }

  const parseRole = (desc?: string | null) => {
    if (!desc) return "Software Engineering"
    const firstLine = desc.split("\n")[0]
    if (firstLine.startsWith("Role: ")) {
      return firstLine.replace("Role: ", "").trim()
    }
    return firstLine.slice(0, 36)
  }

  const parseNotes = (desc?: string | null) => {
    if (!desc) return null
    const lines = desc.split("\n").filter((l) => !l.startsWith("Role: "))
    if (lines.length === 0) return null
    return lines.join(" ").slice(0, 60)
  }

  const filteredAndSorted = useMemo(() => {
    const query = searchTerm.toLowerCase().trim()

    const result = applications.filter((app) => {
      const matchesSearch =
        !query ||
        app.company_name.toLowerCase().includes(query) ||
        (app.description || "").toLowerCase().includes(query) ||
        (app.salary || "").toLowerCase().includes(query)

      const matchesStage =
        stageFilter === "ALL" || (app.stage || "Waiting") === stageFilter

      return matchesSearch && matchesStage
    })

    result.sort((a, b) => {
      let comparison = 0
      if (sortField === "company_name") {
        comparison = a.company_name.localeCompare(b.company_name)
      } else if (sortField === "stage") {
        comparison = (a.stage || "").localeCompare(b.stage || "")
      } else if (sortField === "salary") {
        comparison = (a.salary || "").localeCompare(b.salary || "")
      } else if (sortField === "created_at") {
        const dateA = a.created_at ? new Date(a.created_at).getTime() : 0
        const dateB = b.created_at ? new Date(b.created_at).getTime() : 0
        comparison = dateA - dateB
      }

      return sortOrder === "asc" ? comparison : -comparison
    })

    return result
  }, [applications, searchTerm, stageFilter, sortField, sortOrder])

  const getStageBadgeStyle = (stage?: ApplicationStage | null) => {
    switch (stage) {
      case "Waiting":
        return "bg-[#182418] text-[#F9E5E5] border-[#111A11]"
      case "Scheduled":
        return "bg-[#1E3A8A] text-white border-[#111A11]"
      case "Interviewed":
        return "bg-[#F59E0B] text-[#111A11] border-[#111A11]"
      case "Accepted":
        return "bg-[#4A9413] text-[#EEFF2B] border-[#111A11]"
      default:
        return "bg-zinc-700 text-white border-[#111A11]"
    }
  }

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3.5 h-3.5 opacity-40" />
    }
    return sortOrder === "asc" ? (
      <ArrowUp className="w-3.5 h-3.5 text-[#4A9413]" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-[#4A9413]" />
    )
  }

  return (
    <div className="bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] p-5 sm:p-6 font-sans-arimo">
      {/* Top Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 pb-5 border-b-2 border-[#111A11]/15">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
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

          {/* Stage Filter Select */}
          <div className="relative w-full sm:w-56 flex items-center">
            <Filter className="w-3.5 h-3.5 text-[#4A9413] absolute left-3" />
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-xs font-black uppercase tracking-wider text-[#111A11] focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Stages ({applications.length})</option>
              <option value="Waiting">Target / Waiting</option>
              <option value="Scheduled">Screens & Loops</option>
              <option value="Interviewed">Final Rounds</option>
              <option value="Accepted">Offers Received 🎉</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <div className="text-xs font-mono font-bold text-[#111A11]/70">
            {filteredAndSorted.length} matches
          </div>
          <AddJobApplication />
        </div>
      </div>

      {/* Table Component */}
      <div className="overflow-x-auto border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11]">
        <table className="w-full text-left border-collapse bg-white">
          <thead>
            <tr className="border-b-2 border-[#111A11] bg-[#111A11] text-[#F9E5E5] text-xs font-black uppercase tracking-wider select-none">
              <th
                onClick={() => toggleSort("company_name")}
                className="p-3.5 cursor-pointer hover:bg-[#182418] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span>Company & Role</span>
                  {renderSortIcon("company_name")}
                </div>
              </th>

              <th
                onClick={() => toggleSort("stage")}
                className="p-3.5 cursor-pointer hover:bg-[#182418] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span>Pipeline Stage</span>
                  {renderSortIcon("stage")}
                </div>
              </th>

              <th
                onClick={() => toggleSort("salary")}
                className="p-3.5 cursor-pointer hover:bg-[#182418] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span>Target Compensation</span>
                  {renderSortIcon("salary")}
                </div>
              </th>

              <th
                onClick={() => toggleSort("created_at")}
                className="p-3.5 cursor-pointer hover:bg-[#182418] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span>Tracked Date</span>
                  {renderSortIcon("created_at")}
                </div>
              </th>

              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y-2 divide-[#111A11]/15 text-xs font-sans-arimo">
            {filteredAndSorted.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-16 text-center bg-[#F9E5E5]/20">
                  <div className="max-w-xs mx-auto space-y-2">
                    <p className="text-sm font-black text-[#111A11]">
                      No applications found
                    </p>
                    <p className="text-xs text-[#111A11]/60 font-semibold">
                      Try clearing search filters or create a new job entry.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredAndSorted.map((app) => {
                const roleTitle = parseRole(app.description)
                const notes = parseNotes(app.description)

                return (
                  <tr
                    key={app.id}
                    className="hover:bg-[#F9E5E5]/30 transition-colors group"
                  >
                    {/* Company & Role */}
                    <td className="p-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedApp(app)}
                        className="flex items-start gap-3 text-left cursor-pointer group-hover:translate-x-0.5 transition-transform"
                      >
                        <div className="w-8 h-8 bg-[#4A9413] border border-[#111A11] text-[#EEFF2B] font-black text-sm font-serif-merriweather flex items-center justify-center shrink-0 shadow-[1px_1px_0px_0px_#111A11]">
                          {app.company_name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span className="font-black text-sm text-[#111A11] block group-hover:text-[#4A9413] transition-colors">
                            {app.company_name}
                          </span>
                          <span className="text-xs text-[#111A11]/70 font-bold block">
                            {roleTitle}
                          </span>
                          {notes && (
                            <span className="text-[11px] text-[#111A11]/60 font-medium line-clamp-1 mt-0.5">
                              {notes}
                            </span>
                          )}
                        </div>
                      </button>
                    </td>

                    {/* Inline Stage Dropdown */}
                    <td className="p-3.5">
                      <div className="inline-flex items-center gap-2">
                        <select
                          value={app.stage || "Waiting"}
                          onChange={(e) =>
                            stageMutation.mutate({
                              id: app.id,
                              stage: e.target.value as ApplicationStage,
                            })
                          }
                          disabled={stageMutation.isPending}
                          className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider border-2 shadow-[2px_2px_0px_0px_#111A11] cursor-pointer focus:outline-none ${getStageBadgeStyle(app.stage as ApplicationStage)}`}
                        >
                          {STAGES.map((stg) => (
                            <option
                              key={stg}
                              value={stg}
                              className="bg-white text-[#111A11] font-bold"
                            >
                              {stg}
                            </option>
                          ))}
                        </select>
                        {app.stage === "Accepted" && (
                          <Sparkles className="w-4 h-4 text-[#4A9413]" />
                        )}
                      </div>
                    </td>

                    {/* Salary */}
                    <td className="p-3.5 font-mono font-black text-[#111A11]">
                      {app.salary ? (
                        <span className="bg-[#EEFF2B] px-2 py-0.5 border border-[#111A11] shadow-[1px_1px_0px_0px_#111A11]">
                          {app.salary}
                        </span>
                      ) : (
                        <span className="text-[#111A11]/40 font-normal">
                          Comp TBD
                        </span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="p-3.5 text-[#111A11]/70 font-mono font-medium">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#4A9413]" />
                        <span>
                          {app.created_at
                            ? new Date(app.created_at).toLocaleDateString(
                                undefined,
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                },
                              )
                            : "Recently"}
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedApp(app)}
                          className="p-1.5 bg-white hover:bg-[#EEFF2B] text-[#111A11] border border-[#111A11] shadow-[1px_1px_0px_0px_#111A11] cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#4A9413]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingApp(app)}
                          className="p-1.5 bg-white hover:bg-[#EEFF2B] text-[#111A11] border border-[#111A11] shadow-[1px_1px_0px_0px_#111A11] cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                          title="Edit Details"
                        >
                          <Edit className="w-3.5 h-3.5 text-[#111A11]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingApp(app)}
                          className="p-1.5 bg-white hover:bg-red-600 hover:text-white text-red-600 border border-[#111A11] shadow-[1px_1px_0px_0px_#111A11] cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                          title="Delete Application"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Stats Bar */}
      <div className="pt-4 mt-4 border-t-2 border-[#111A11]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#111A11]/70 font-semibold">
        <span>
          Showing {filteredAndSorted.length} of {applications.length} pipeline
          applications
        </span>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#4A9413] animate-pulse" />
          <span className="font-mono text-[#4A9413] font-bold">
            Live Synchronization Active
          </span>
        </div>
      </div>

      {/* Modals */}
      {selectedApp && (
        <JobDetailsModal
          application={selectedApp}
          isOpen={!!selectedApp}
          onClose={() => setSelectedApp(null)}
        />
      )}

      {editingApp && (
        <EditJobApplication
          application={editingApp}
          isOpen={!!editingApp}
          onClose={() => setEditingApp(null)}
        />
      )}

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
