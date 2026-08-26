import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  Briefcase,
  Building,
  DollarSign,
  FileText,
  Plus,
  X,
} from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import {
  type ApplicationStage,
  type JobApplicationCreate,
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

interface AddJobApplicationProps {
  defaultStage?: ApplicationStage
  triggerButton?: React.ReactNode
}

export const AddJobApplication: React.FC<AddJobApplicationProps> = ({
  defaultStage = "Waiting",
  triggerButton,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    defaultValues: {
      company_name: "",
      salary: "",
      stage: defaultStage,
      role: "",
      notes: "",
    },
  })

  const mutation = useMutation({
    mutationFn: (data: JobApplicationCreate) =>
      JobapplicationsService.createJobapplication({ body: data }),
    onSuccess: () => {
      showSuccessToast("Job application tracked successfully!")
      form.reset({
        company_name: "",
        salary: "",
        stage: defaultStage,
        role: "",
        notes: "",
      })
      setIsOpen(false)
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

    const payload: JobApplicationCreate = {
      company_name: data.company_name,
      salary: data.salary || null,
      stage: data.stage,
      description: description || null,
    }

    mutation.mutate(payload)
  }

  return (
    <>
      {triggerButton ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-block cursor-pointer bg-transparent border-none p-0 text-left"
        >
          {triggerButton}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Track New Role</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A11]/80 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-lg bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] p-6 sm:p-8 relative my-8">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 mb-5 border-b-2 border-[#111A11]">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-[#EEFF2B] border-2 border-[#111A11] text-[#111A11] shadow-[2px_2px_0px_0px_#111A11]">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#111A11] font-serif-merriweather">
                    Track New Application
                  </h3>
                  <p className="text-xs text-[#111A11]/70 font-semibold font-sans-arimo">
                    Add role details, compensation targets, and interview notes
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 bg-[#F9E5E5] text-[#111A11] hover:bg-[#EEFF2B] border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label
                  htmlFor="add-app-company"
                  className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                >
                  Company Name <span className="text-red-600">*</span>
                </label>
                <div className="relative flex items-center">
                  <Building className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
                  <input
                    id="add-app-company"
                    type="text"
                    placeholder="e.g. Anthropic, Stripe, Figma"
                    {...form.register("company_name")}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
                  />
                </div>
                {form.formState.errors.company_name && (
                  <p className="text-xs text-red-600 font-bold mt-1">
                    {form.formState.errors.company_name.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="add-app-role"
                    className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                  >
                    Role Title
                  </label>
                  <input
                    id="add-app-role"
                    type="text"
                    placeholder="e.g. Senior Frontend Engineer"
                    {...form.register("role")}
                    className="w-full px-3.5 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
                  />
                </div>

                <div>
                  <label
                    htmlFor="add-app-salary"
                    className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                  >
                    Target Comp / Offer
                  </label>
                  <div className="relative flex items-center">
                    <DollarSign className="w-4 h-4 text-[#4A9413] absolute left-3" />
                    <input
                      id="add-app-salary"
                      type="text"
                      placeholder="e.g. $190,000 - $220,000"
                      {...form.register("salary")}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="add-app-stage"
                  className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                >
                  Pipeline Stage
                </label>
                <select
                  id="add-app-stage"
                  {...form.register("stage")}
                  className="w-full px-3.5 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] font-bold focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
                >
                  <option value="Waiting">Target / In Queue (Waiting)</option>
                  <option value="Scheduled">Screens & Loops (Scheduled)</option>
                  <option value="Interviewed">
                    Final Rounds (Interviewed)
                  </option>
                  <option value="Accepted">Offer Received 🎉 (Accepted)</option>
                  <option value="Rejected">Archived / Passed (Rejected)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="add-app-notes"
                  className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                >
                  Interview Notes & Talking Points
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-[#4A9413] absolute left-3.5 top-3" />
                  <textarea
                    id="add-app-notes"
                    rows={3}
                    placeholder="Recruiter contact, tech stack highlights, interview dates..."
                    {...form.register("notes")}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t-2 border-[#111A11]/15">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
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
                  {mutation.isPending ? "Saving..." : "Save Application →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
