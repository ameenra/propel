import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AlertTriangle, Trash2, X } from "lucide-react"
import type React from "react"

import type { JobApplicationPublic } from "@/client"
import { JobapplicationsService } from "@/client"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

interface DeleteJobApplicationProps {
  application: JobApplicationPublic
  isOpen: boolean
  onClose: () => void
}

export const DeleteJobApplication: React.FC<DeleteJobApplicationProps> = ({
  application,
  isOpen,
  onClose,
}) => {
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const mutation = useMutation({
    mutationFn: () =>
      JobapplicationsService.deleteJobapplication({
        path: { id: application.id },
      }),
    onSuccess: () => {
      showSuccessToast("Job application deleted from pipeline.")
      onClose()
    },
    onError: handleError.bind(showErrorToast),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["jobapplications"] })
    },
  })

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A11]/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] p-6 relative">
        <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#111A11]">
          <div className="flex items-center gap-2 text-red-600 font-black uppercase tracking-wider text-xs">
            <AlertTriangle className="w-4 h-4" />
            <span>Confirm Deletion</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 bg-[#F9E5E5] text-[#111A11] hover:bg-[#EEFF2B] border border-[#111A11] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 mb-6">
          <h4 className="text-lg font-black text-[#111A11] font-serif-merriweather">
            Delete {application.company_name}?
          </h4>
          <p className="text-xs text-[#111A11]/75 font-sans-arimo leading-relaxed font-medium">
            Are you sure you want to remove this role from your pipeline? All
            associated salary notes and interview talking points will be
            permanently deleted.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-[#111A11]/15">
          <button
            type="button"
            onClick={onClose}
            disabled={mutation.isPending}
            className="px-4 py-2 bg-[#F9E5E5] text-[#111A11] font-bold text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] hover:bg-white cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>
              {mutation.isPending ? "Deleting..." : "Delete Application"}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
