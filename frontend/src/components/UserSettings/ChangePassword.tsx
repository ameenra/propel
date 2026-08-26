import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { KeyRound, Lock, ShieldCheck } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { type UpdatePassword, UsersService } from "@/client"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

const formSchema = z
  .object({
    current_password: z
      .string()
      .min(1, { message: "Current password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),
    new_password: z
      .string()
      .min(1, { message: "New password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),
    confirm_password: z
      .string()
      .min(1, { message: "Password confirmation is required" }),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: "The new passwords don't match",
    path: ["confirm_password"],
  })

type FormData = z.infer<typeof formSchema>

const ChangePassword = () => {
  const { showSuccessToast, showErrorToast } = useCustomToast()
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onSubmit",
    criteriaMode: "all",
    defaultValues: {
      current_password: "",
      new_password: "",
      confirm_password: "",
    },
  })

  const mutation = useMutation({
    mutationFn: (data: UpdatePassword) =>
      UsersService.updatePasswordMe({ body: data }),
    onSuccess: () => {
      showSuccessToast("Password updated successfully!")
      form.reset()
    },
    onError: handleError.bind(showErrorToast),
  })

  const onSubmit = async (data: FormData) => {
    mutation.mutate(data)
  }

  return (
    <div className="p-6 sm:p-8 bg-white border-2 border-[#111A11] shadow-[6px_6px_0px_0px_#111A11] max-w-xl font-sans-arimo">
      <div className="pb-4 mb-6 border-b-2 border-[#111A11]">
        <h3 className="text-lg font-black text-[#111A11] font-serif-merriweather">
          Change Account Password
        </h3>
        <p className="text-xs text-[#111A11]/70 font-semibold mt-0.5">
          Ensure your account uses a secure password with at least 8 characters
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label
            htmlFor="change-current-password"
            className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
          >
            Current Password
          </label>
          <div className="relative flex items-center">
            <Lock className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
            <input
              id="change-current-password"
              type="password"
              placeholder="••••••••••••"
              {...form.register("current_password")}
              className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
            />
          </div>
          {form.formState.errors.current_password && (
            <p className="text-xs text-red-600 font-bold mt-1">
              {form.formState.errors.current_password.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="change-new-password"
            className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
          >
            New Password
          </label>
          <div className="relative flex items-center">
            <KeyRound className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
            <input
              id="change-new-password"
              type="password"
              placeholder="••••••••••••"
              {...form.register("new_password")}
              className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
            />
          </div>
          {form.formState.errors.new_password && (
            <p className="text-xs text-red-600 font-bold mt-1">
              {form.formState.errors.new_password.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="change-confirm-password"
            className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
          >
            Confirm New Password
          </label>
          <div className="relative flex items-center">
            <ShieldCheck className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
            <input
              id="change-confirm-password"
              type="password"
              placeholder="••••••••••••"
              {...form.register("confirm_password")}
              className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
            />
          </div>
          {form.formState.errors.confirm_password && (
            <p className="text-xs text-red-600 font-bold mt-1">
              {form.formState.errors.confirm_password.message}
            </p>
          )}
        </div>

        <div className="pt-3 flex justify-end border-t-2 border-[#111A11]/15">
          <button
            type="submit"
            disabled={mutation.isPending}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer disabled:opacity-50"
          >
            <span>
              {mutation.isPending
                ? "Updating Password..."
                : "Update Password →"}
            </span>
          </button>
        </div>
      </form>
    </div>
  )
}

export default ChangePassword
