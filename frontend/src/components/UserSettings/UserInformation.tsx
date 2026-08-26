import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Edit2, Mail, Save, User, X } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { UsersService, type UserUpdateMe } from "@/client"
import useAuth from "@/hooks/useAuth"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

const formSchema = z.object({
  full_name: z.string().max(30).optional(),
  email: z.email({ message: "Invalid email address" }),
})

type FormData = z.infer<typeof formSchema>

const UserInformation = () => {
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()
  const [editMode, setEditMode] = useState(false)
  const { user: currentUser } = useAuth()

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      full_name: currentUser?.full_name ?? undefined,
      email: currentUser?.email,
    },
  })

  const toggleEditMode = () => {
    setEditMode(!editMode)
  }

  const mutation = useMutation({
    mutationFn: (data: UserUpdateMe) =>
      UsersService.updateUserMe({ body: data }),
    onSuccess: () => {
      showSuccessToast("Profile updated successfully")
      toggleEditMode()
    },
    onError: handleError.bind(showErrorToast),
    onSettled: () => {
      queryClient.invalidateQueries()
    },
  })

  const onSubmit = (data: FormData) => {
    const updateData: UserUpdateMe = {}

    if (data.full_name !== currentUser?.full_name) {
      updateData.full_name = data.full_name
    }
    if (data.email !== currentUser?.email) {
      updateData.email = data.email
    }

    mutation.mutate(updateData)
  }

  const onCancel = () => {
    form.reset({
      full_name: currentUser?.full_name ?? undefined,
      email: currentUser?.email,
    })
    toggleEditMode()
  }

  return (
    <div className="p-6 sm:p-8 bg-white border-2 border-[#111A11] shadow-[6px_6px_0px_0px_#111A11] max-w-xl font-sans-arimo">
      <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-[#111A11]">
        <div>
          <h3 className="text-lg font-black text-[#111A11] font-serif-merriweather">
            Personal Information
          </h3>
          <p className="text-xs text-[#111A11]/70 font-semibold mt-0.5">
            Your name and primary communication address
          </p>
        </div>
        {!editMode && (
          <button
            type="button"
            onClick={toggleEditMode}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#EEFF2B] text-[#111A11] border-2 border-[#111A11] text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit Profile</span>
          </button>
        )}
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label
            htmlFor="profile-full-name"
            className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
          >
            Full Name
          </label>
          {editMode ? (
            <div className="relative flex items-center">
              <User className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="profile-full-name"
                type="text"
                {...form.register("full_name")}
                className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
              />
            </div>
          ) : (
            <div className="p-3 bg-[#F9E5E5]/50 border-2 border-[#111A11] text-sm font-bold text-[#111A11]">
              {currentUser?.full_name || "Not specified"}
            </div>
          )}
          {form.formState.errors.full_name && (
            <p className="text-xs text-red-600 font-bold mt-1">
              {form.formState.errors.full_name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="profile-email"
            className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
          >
            Email Address
          </label>
          {editMode ? (
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="profile-email"
                type="email"
                {...form.register("email")}
                className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
              />
            </div>
          ) : (
            <div className="p-3 bg-[#F9E5E5]/50 border-2 border-[#111A11] text-sm font-mono font-bold text-[#111A11]">
              {currentUser?.email}
            </div>
          )}
          {form.formState.errors.email && (
            <p className="text-xs text-red-600 font-bold mt-1">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>

        {editMode && (
          <div className="pt-3 flex items-center justify-end gap-3 border-t-2 border-[#111A11]/15">
            <button
              type="button"
              onClick={onCancel}
              disabled={mutation.isPending}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F9E5E5] text-[#111A11] font-bold text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              disabled={mutation.isPending || !form.formState.isDirty}
              className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{mutation.isPending ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        )}
      </form>
    </div>
  )
}

export default UserInformation
