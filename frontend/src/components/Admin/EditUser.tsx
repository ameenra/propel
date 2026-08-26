import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Lock, Mail, Pencil, Shield, User, X } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { type UserPublic, UsersService } from "@/client"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

const formSchema = z
  .object({
    email: z.email({ message: "Invalid email address" }),
    full_name: z.string().optional(),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" })
      .optional()
      .or(z.literal("")),
    confirm_password: z.string().optional(),
    is_superuser: z.boolean().optional(),
    is_active: z.boolean().optional(),
  })
  .refine((data) => !data.password || data.password === data.confirm_password, {
    message: "The passwords don't match",
    path: ["confirm_password"],
  })

type FormData = z.infer<typeof formSchema>

interface EditUserProps {
  user: UserPublic
  onSuccess: () => void
}

const EditUser = ({ user, onSuccess }: EditUserProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      email: user.email,
      full_name: user.full_name ?? undefined,
      is_superuser: user.is_superuser,
      is_active: user.is_active,
    },
  })

  const mutation = useMutation({
    mutationFn: (data: FormData) =>
      UsersService.updateUser({ path: { user_id: user.id }, body: data }),
    onSuccess: () => {
      showSuccessToast("User details updated successfully")
      setIsOpen(false)
      onSuccess()
    },
    onError: handleError.bind(showErrorToast),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
    },
  })

  const onSubmit = (data: FormData) => {
    const { confirm_password: _, ...submitData } = data
    if (!submitData.password) {
      delete submitData.password
    }
    mutation.mutate(submitData)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#111A11] hover:bg-[#F9E5E5] text-left cursor-pointer transition-colors"
      >
        <Pencil className="w-3.5 h-3.5 text-[#4A9413]" />
        <span>Edit User</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A11]/85 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-lg bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] p-6 sm:p-8 relative my-8 font-sans-arimo">
            <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-[#111A11]">
              <div>
                <h3 className="text-xl font-black text-[#111A11] font-serif-merriweather">
                  Edit User Account
                </h3>
                <p className="text-xs text-[#111A11]/70 font-semibold mt-0.5">
                  Update credentials and permissions for {user.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 bg-[#F9E5E5] text-[#111A11] hover:bg-[#EEFF2B] border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label
                  htmlFor="edit-user-email"
                  className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                >
                  Email Address *
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
                  <input
                    id="edit-user-email"
                    type="email"
                    required
                    {...form.register("email")}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40"
                  />
                </div>
                {form.formState.errors.email && (
                  <p className="text-xs text-red-600 font-bold mt-1">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="edit-user-name"
                  className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                >
                  Full Name
                </label>
                <div className="relative flex items-center">
                  <User className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
                  <input
                    id="edit-user-name"
                    type="text"
                    {...form.register("full_name")}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="edit-user-password"
                    className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                  >
                    Reset Password (Optional)
                  </label>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
                    <input
                      id="edit-user-password"
                      type="password"
                      placeholder="Leave blank to keep"
                      {...form.register("password")}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40"
                    />
                  </div>
                  {form.formState.errors.password && (
                    <p className="text-xs text-red-600 font-bold mt-1">
                      {form.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="edit-user-confirm-password"
                    className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                  >
                    Confirm Password
                  </label>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
                    <input
                      id="edit-user-confirm-password"
                      type="password"
                      placeholder="Leave blank to keep"
                      {...form.register("confirm_password")}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40"
                    />
                  </div>
                  {form.formState.errors.confirm_password && (
                    <p className="text-xs text-red-600 font-bold mt-1">
                      {form.formState.errors.confirm_password.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="p-4 bg-[#F9E5E5]/60 border-2 border-[#111A11] space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    {...form.register("is_superuser")}
                    className="w-4 h-4 accent-[#4A9413] border-2 border-[#111A11]"
                  />
                  <div className="text-xs">
                    <span className="font-black text-[#111A11] flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-[#4A9413]" />{" "}
                      Superuser Access
                    </span>
                    <span className="text-[#111A11]/70 block">
                      Grants admin management privileges
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    {...form.register("is_active")}
                    className="w-4 h-4 accent-[#4A9413] border-2 border-[#111A11]"
                  />
                  <div className="text-xs">
                    <span className="font-black text-[#111A11]">
                      Active Status
                    </span>
                    <span className="text-[#111A11]/70 block">
                      User account enabled
                    </span>
                  </div>
                </label>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t-2 border-[#111A11]/15">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  disabled={mutation.isPending}
                  className="px-4 py-2.5 bg-[#F9E5E5] text-[#111A11] font-bold text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer disabled:opacity-50"
                >
                  <span>
                    {mutation.isPending ? "Updating..." : "Save Changes"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default EditUser
