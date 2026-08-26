import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import {
  createFileRoute,
  Link as RouterLink,
  redirect,
} from "@tanstack/react-router"
import { ArrowRight, Mail } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { LoginService } from "@/client"
import { AuthLayout } from "@/components/Common/AuthLayout"
import { isLoggedIn } from "@/hooks/useAuth"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

const formSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
})

type FormData = z.infer<typeof formSchema>

export const Route = createFileRoute("/recover-password")({
  component: RecoverPassword,
  beforeLoad: async () => {
    if (isLoggedIn()) {
      throw redirect({
        to: "/dashboard",
      })
    }
  },
  head: () => ({
    meta: [
      {
        title: "Recover Password — Propel",
      },
    ],
  }),
})

function RecoverPassword() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  })
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const recoverPassword = async (data: FormData) => {
    await LoginService.recoverPassword({
      path: { email: data.email },
    })
  }

  const mutation = useMutation({
    mutationFn: recoverPassword,
    onSuccess: () => {
      showSuccessToast(
        "If that email is registered, recovery instructions have been sent",
      )
      form.reset()
    },
    onError: handleError.bind(showErrorToast),
  })

  const onSubmit = async (data: FormData) => {
    if (mutation.isPending) return
    mutation.mutate(data)
  }

  return (
    <AuthLayout>
      <div className="space-y-6 font-sans-arimo">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#EEFF2B] text-[#111A11] border border-[#111A11] text-[10px] font-black uppercase tracking-wider mb-1">
            <span>Account Security</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111A11] font-serif-merriweather">
            Reset Password
          </h1>
          <p className="text-xs sm:text-sm text-[#111A11]/70 font-semibold">
            Enter your email to receive recovery instructions
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="recover-email"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Registered Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="recover-email"
                type="email"
                required
                placeholder="user@example.com"
                {...form.register("email")}
                className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
              />
            </div>
            {form.formState.errors.email && (
              <p className="text-xs text-red-600 font-bold mt-1">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full py-3 px-4 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer disabled:opacity-60 mt-2"
          >
            <span>
              {mutation.isPending ? "Sending Link..." : "Send Recovery Link"}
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
