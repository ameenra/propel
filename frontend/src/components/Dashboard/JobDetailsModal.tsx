import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  Calendar,
  DollarSign,
  Edit,
  FileText,
  Trash2,
  X,
  Zap,
} from "lucide-react"
import type React from "react"
import { useState } from "react"

import {
  type ApplicationStage,
  type JobApplicationPublic,
  JobapplicationsService,
} from "@/client"
import useCustomToast from "@/hooks/useCustomToast"
import { DeleteJobApplication } from "./DeleteJobApplication"
import { EditJobApplication } from "./EditJobApplication"

interface JobDetailsModalProps {
  application: JobApplicationPublic | null
  isOpen: boolean
  onClose: () => void
}

export const JobDetailsModal: React.FC<JobDetailsModalProps> = ({
  application,
  isOpen,
  onClose,
}) => {
  const queryClient = useQueryClient()
  const { showSuccessToast } = useCustomToast()
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  const stageMutation = useMutation({
    mutationFn: (stage: ApplicationStage) =>
      JobapplicationsService.updateJobapplication({
        path: { id: application?.id || "" },
        body: { stage },
      }),
    onSuccess: (res) => {
      showSuccessToast(`Moved to ${res.data.stage}`)
      queryClient.invalidateQueries({ queryKey: ["jobapplications"] })
    },
  })

  if (!isOpen || !application) return null

  // Parse notes and role
  const parseDescription = (desc?: string | null) => {
    if (!desc)
      return { role: "Software Role", notes: "No specific notes saved yet." }
    const lines = desc.split("\n")
    let role = ""
    let notes = ""
    const remaining: string[] = []

    for (const line of lines) {
      if (line.startsWith("Role: ")) {
        role = line.replace("Role: ", "").trim()
      } else if (line.startsWith("Notes: ")) {
        notes = line.replace("Notes: ", "").trim()
      } else {
        remaining.push(line)
      }
    }

    if (!role && remaining.length > 0) {
      role = remaining[0]
      notes = remaining.slice(1).join("\n")
    }

    return {
      role: role || "Software Role",
      notes: notes || remaining.join("\n") || "No specific notes saved yet.",
    }
  }

  const { role, notes } = parseDescription(application.description)

  const stages: {
    stage: ApplicationStage
    label: string
    activeClass: string
  }[] = [
    {
      stage: "Waiting",
      label: "In Queue",
      activeClass: "bg-[#182418] text-[#F9E5E5] border-[#111A11]",
    },
    {
      stage: "Scheduled",
      label: "Screen / Loop",
      activeClass: "bg-blue-600 text-white border-[#111A11]",
    },
    {
      stage: "Interviewed",
      label: "Final Rounds",
      activeClass: "bg-yellow-500 text-[#111A11] border-[#111A11]",
    },
    {
      stage: "Accepted",
      label: "Offer 🎉",
      activeClass: "bg-[#EEFF2B] text-[#111A11] border-[#111A11]",
    },
    {
      stage: "Rejected",
      label: "Archived",
      activeClass: "bg-zinc-600 text-white border-[#111A11]",
    },
  ]

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A11]/85 backdrop-blur-sm overflow-y-auto">
        <div className="w-full max-w-xl bg-white border-2 border-[#111A11] shadow-[10px_10px_0px_0px_#111A11] p-6 sm:p-8 relative my-8 font-sans-arimo">
          {/* Top Bar */}
          <div className="flex items-start justify-between pb-4 mb-5 border-b-2 border-[#111A11]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#4A9413] border-2 border-[#111A11] text-[#EEFF2B] font-black text-xl font-serif-merriweather flex items-center justify-center shadow-[2px_2px_0px_0px_#111A11]">
                {application.company_name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#111A11] font-serif-merriweather">
                  {application.company_name}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#4A9413]">
                  {role}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 bg-[#F9E5E5] text-[#111A11] hover:bg-[#EEFF2B] border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="p-3 bg-[#F9E5E5] border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11]">
              <div className="text-[10px] font-black uppercase tracking-wider text-[#111A11]/70 mb-1 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-[#4A9413]" />{" "}
                Compensation
              </div>
              <div className="text-base font-black text-[#111A11] font-mono">
                {application.salary || "Target not set"}
              </div>
            </div>

            <div className="p-3 bg-[#111A11] text-[#F9E5E5] border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#4A9413]">
              <div className="text-[10px] font-black uppercase tracking-wider text-[#EEFF2B] mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Date Added
              </div>
              <div className="text-xs font-bold font-mono">
                {application.created_at
                  ? new Date(application.created_at).toLocaleDateString(
                      undefined,
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      },
                    )
                  : "Recently"}
              </div>
            </div>
          </div>

          {/* Pipeline Stage Transition Switcher */}
          <div className="mb-6">
            <div className="text-xs font-black uppercase tracking-wider text-[#111A11] mb-2 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#4A9413]" /> Pipeline Stage
              Progression
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {stages.map((s) => {
                const isCurrent = application.stage === s.stage
                return (
                  <button
                    key={s.stage}
                    type="button"
                    onClick={() => stageMutation.mutate(s.stage)}
                    disabled={stageMutation.isPending || isCurrent}
                    className={`py-2 px-1 text-center text-xs font-black uppercase tracking-wider border-2 transition-all cursor-pointer ${
                      isCurrent
                        ? `${s.activeClass} shadow-[3px_3px_0px_0px_#111A11]`
                        : "bg-white text-[#111A11]/60 border-[#111A11]/30 hover:border-[#111A11] hover:text-[#111A11]"
                    }`}
                  >
                    {s.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Interview & Strategy Notes */}
          <div className="mb-6">
            <div className="text-xs font-black uppercase tracking-wider text-[#111A11] mb-2 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#4A9413]" /> Interview
              Talking Points & Strategy
            </div>
            <div className="p-4 bg-[#182418] text-[#F9E5E5] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] text-xs font-mono whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
              {notes}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t-2 border-[#111A11]/15 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIsDeleteOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 border border-transparent hover:border-red-600 transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsEditOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-[#F9E5E5] text-[#111A11] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer"
              >
                <Edit className="w-3.5 h-3.5 text-[#4A9413]" />
                <span>Edit Details</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-[#111A11] hover:bg-[#203020] text-[#EEFF2B] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#4A9413] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {isEditOpen && (
        <EditJobApplication
          application={application}
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
        />
      )}

      {isDeleteOpen && (
        <DeleteJobApplication
          application={application}
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false)
            onClose()
          }}
        />
      )}
    </>
  )
}
