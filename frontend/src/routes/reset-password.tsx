import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import {
  createFileRoute,
  Link as RouterLink,
  redirect,
  useNavigate,
} from "@tanstack/react-router"
import { ArrowRight, Lock } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { LoginService } from "@/client"
import { AuthLayout } from "@/components/Common/AuthLayout"
import { isLoggedIn } from "@/hooks/useAuth"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

const searchSchema = z.object({
  token: z.string().catch(""),
})

const formSchema = z
  .object({
    new_password: z
      .string()
      .min(1, { message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),
    confirm_password: z
      .string()
      .min(1, { message: "Password confirmation is required" }),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: "The passwords don't match",
    path: ["confirm_password"],
  })

type FormData = z.infer<typeof formSchema>

export const Route = createFileRoute("/reset-password")({
  component: ResetPassword,
  validateSearch: searchSchema,
  beforeLoad: async ({ search }) => {
    if (isLoggedIn()) {
      throw redirect({ to: "/dashboard" })
    }
    if (!search.token) {
      throw redirect({ to: "/login" })
    }
  },
  head: () => ({
    meta: [
      {
        title: "Set New Password — Propel",
      },
    ],
  }),
})

function ResetPassword() {
  const { token } = Route.useSearch()
  const { showSuccessToast, showErrorToast } = useCustomToast()
  const navigate = useNavigate()

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      new_password: "",
      confirm_password: "",
    },
  })

  const mutation = useMutation({
    mutationFn: (data: { new_password: string; token: string }) =>
      LoginService.resetPassword({ body: data }),
    onSuccess: () => {
      showSuccessToast("Password updated successfully! Please log in.")
      form.reset()
      navigate({ to: "/login" })
    },
    onError: handleError.bind(showErrorToast),
  })

  const onSubmit = (data: FormData) => {
    mutation.mutate({ new_password: data.new_password, token })
  }

  return (
    <AuthLayout>
      <div className="space-y-6 font-sans-arimo">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#EEFF2B] text-[#111A11] border border-[#111A11] text-[10px] font-black uppercase tracking-wider mb-1">
            <span>Security Update</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111A11] font-serif-merriweather">
            Create New Password
          </h1>
          <p className="text-xs sm:text-sm text-[#111A11]/70 font-semibold">
            Choose a strong password to secure your candidate pipeline
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="reset-new-password"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              New Password (Min 8 Characters)
            </label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="reset-new-password"
                type="password"
                required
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
              htmlFor="reset-confirm-password"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Confirm New Password
            </label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="reset-confirm-password"
                type="password"
                required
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

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full py-3 px-4 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer disabled:opacity-60 mt-2"
          >
            <span>
              {mutation.isPending ? "Updating Password..." : "Reset Password"}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="text-center pt-2 text-xs font-semibold text-[#111A11]/70 border-t border-[#111A11]/15">
          Remember your password?{" "}
          <RouterLink
            to="/login"
            className="text-[#4A9413] font-black underline underline-offset-4 hover:text-[#111A11]"
          >
            Return to login
          </RouterLink>
        </div>
      </div>
    </AuthLayout>
  )
}
