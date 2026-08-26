import { zodResolver } from "@hookform/resolvers/zod"
import {
  createFileRoute,
  Link as RouterLink,
  redirect,
} from "@tanstack/react-router"
import { ArrowRight, Lock, Mail } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import type { Body_login_login_access_token as AccessToken } from "@/client"
import { AuthLayout } from "@/components/Common/AuthLayout"
import useAuth, { isLoggedIn } from "@/hooks/useAuth"

const formSchema = z.object({
  username: z.email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .min(8, { message: "Password must be at least 8 characters" }),
}) satisfies z.ZodType<AccessToken>

type FormData = z.infer<typeof formSchema>

export const Route = createFileRoute("/login")({
  component: Login,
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
        title: "Log In — Propel",
      },
    ],
  }),
})

function Login() {
  const { loginMutation } = useAuth()
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      username: "",
      password: "",
    },
  })

  const onSubmit = (data: FormData) => {
    if (loginMutation.isPending) return
    loginMutation.mutate(data)
  }

  return (
    <AuthLayout>
      <div className="space-y-6 font-sans-arimo">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#EEFF2B] text-[#111A11] border border-[#111A11] text-[10px] font-black uppercase tracking-wider mb-1">
            <span>Authentication</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111A11] font-serif-merriweather">
            Welcome Back
          </h1>
          <p className="text-xs sm:text-sm text-[#111A11]/70 font-semibold">
            Log in to manage your active job search pipeline
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="login-username"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="login-username"
                type="email"
                required
                placeholder="user@example.com"
                {...form.register("username")}
                className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
              />
            </div>
            {form.formState.errors.username && (
              <p className="text-xs text-red-600 font-bold mt-1">
                {form.formState.errors.username.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="login-password"
                className="text-xs font-black uppercase tracking-wider text-[#111A11]"
              >
                Password
              </label>
              <RouterLink
                to="/recover-password"
                className="text-xs font-bold text-[#4A9413] hover:underline"
              >
                Forgot password?
              </RouterLink>
            </div>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="login-password"
                type="password"
                required
                placeholder="••••••••••••"
                {...form.register("password")}
                className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
              />
            </div>
            {form.formState.errors.password && (
              <p className="text-xs text-red-600 font-bold mt-1">
                {form.formState.errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full py-3 px-4 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer disabled:opacity-60 mt-2"
          >
            <span>
              {loginMutation.isPending
                ? "Authenticating..."
                : "Sign In to Workspace"}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="text-center pt-2 text-xs font-semibold text-[#111A11]/70 border-t border-[#111A11]/15">
          Don't have an account yet?{" "}
          <RouterLink
            to="/signup"
            className="text-[#4A9413] font-black underline underline-offset-4 hover:text-[#111A11]"
          >
            Create free workspace
          </RouterLink>
        </div>
      </div>
    </AuthLayout>
  )
}
