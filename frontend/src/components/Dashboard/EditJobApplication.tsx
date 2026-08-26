import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Building, DollarSign, FileText, X } from "lucide-react"
import type React from "react"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import {
  type ApplicationStage,
  type JobApplicationPublic,
  type JobApplicationUpdate,
  JobapplicationsService,
} from "@/client"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

const formSchema = z.object({
  company_name: z.string().min(1, { message: "Company name is required" }),
  salary: z.string().optional(),
  stage: z.enum([
    "Waiting",
    "Scheduled",
    "Interviewed",
    "Accepted",
    "Rejected",
  ] as const),
  role: z.string().optional(),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

interface EditJobApplicationProps {
  application: JobApplicationPublic
  isOpen: boolean
  onClose: () => void
}

const parseDescription = (desc?: string | null) => {
  if (!desc) return { role: "", notes: "" }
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

  return { role, notes: notes || remaining.join("\n") }
}

export const EditJobApplication: React.FC<EditJobApplicationProps> = ({
  application,
  isOpen,
  onClose,
}) => {
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const initial = parseDescription(application.description)

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    defaultValues: {
      company_name: application.company_name,
      salary: application.salary || "",
      stage: (application.stage || "Waiting") as ApplicationStage,
      role: initial.role,
      notes: initial.notes,
    },
  })

  useEffect(() => {
    const current = parseDescription(application.description)
    form.reset({
      company_name: application.company_name,
      salary: application.salary || "",
      stage: (application.stage || "Waiting") as ApplicationStage,
      role: current.role,
      notes: current.notes,
    })
  }, [application, form])

  const mutation = useMutation({
    mutationFn: (data: JobApplicationUpdate) =>
      JobapplicationsService.updateJobapplication({
        path: { id: application.id },
        body: data,
      }),
    onSuccess: () => {
      showSuccessToast("Job application updated successfully!")
      onClose()
    },
    onError: handleError.bind(showErrorToast),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["jobapplications"] })
    },
  })

  const onSubmit = (data: FormData) => {
    const description = [
      data.role ? `Role: ${data.role}` : "",
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n")

    const payload: JobApplicationUpdate = {
      company_name: data.company_name,
      salary: data.salary || null,
      stage: data.stage,
      description: description || null,
    }

    mutation.mutate(payload)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A11]/80 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] p-6 sm:p-8 relative my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-5 border-b-2 border-[#111A11]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#EEFF2B] border-2 border-[#111A11] text-[#111A11] shadow-[2px_2px_0px_0px_#111A11]">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-[#111A11] font-serif-merriweather">
                Edit Application
              </h3>
              <p className="text-xs text-[#111A11]/70 font-semibold font-sans-arimo">
                Update status, compensation notes, and interview prep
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

        {/* Form */}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="edit-app-company"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Company Name <span className="text-red-600">*</span>
            </label>
            <input
              id="edit-app-company"
              type="text"
              {...form.register("company_name")}
              className="w-full px-3.5 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
            />
            {form.formState.errors.company_name && (
              <p className="text-xs text-red-600 font-bold mt-1">
                {form.formState.errors.company_name.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="edit-app-role"
                className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
              >
                Role Title
              </label>
              <input
                id="edit-app-role"
                type="text"
                {...form.register("role")}
                className="w-full px-3.5 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
              />
            </div>

            <div>
              <label
                htmlFor="edit-app-salary"
                className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
              >
                Target Comp / Offer
              </label>
              <div className="relative flex items-center">
                <DollarSign className="w-4 h-4 text-[#4A9413] absolute left-3" />
                <input
                  id="edit-app-salary"
                  type="text"
                  {...form.register("salary")}
                  className="w-full pl-9 pr-3.5 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="edit-app-stage"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Pipeline Stage
            </label>
            <select
              id="edit-app-stage"
              {...form.register("stage")}
              className="w-full px-3.5 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] font-bold focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
            >
              <option value="Waiting">Target / In Queue (Waiting)</option>
              <option value="Scheduled">Screens & Loops (Scheduled)</option>
              <option value="Interviewed">Final Rounds (Interviewed)</option>
              <option value="Accepted">Offer Received 🎉 (Accepted)</option>
              <option value="Rejected">Archived / Passed (Rejected)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="edit-app-notes"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Interview Notes & Strategy
            </label>
            <div className="relative">
              <FileText className="w-4 h-4 text-[#4A9413] absolute left-3.5 top-3" />
              <textarea
                id="edit-app-notes"
                rows={3}
                {...form.register("notes")}
                className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
              />
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t-2 border-[#111A11]/15">
            <button
              type="button"
              onClick={onClose}
              disabled={mutation.isPending}
              className="px-4 py-2.5 bg-[#F9E5E5] text-[#111A11] font-bold text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] hover:bg-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="px-5 py-2.5 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            >
              {mutation.isPending ? "Updating..." : "Save Changes →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
