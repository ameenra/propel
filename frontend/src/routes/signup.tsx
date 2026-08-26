import { zodResolver } from "@hookform/resolvers/zod"
import {
  createFileRoute,
  Link as RouterLink,
  redirect,
} from "@tanstack/react-router"
import { ArrowRight, Lock, Mail, ShieldCheck, User } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { AuthLayout } from "@/components/Common/AuthLayout"
import useAuth, { isLoggedIn } from "@/hooks/useAuth"

const formSchema = z
  .object({
    email: z.email({ message: "Invalid email address" }),
    full_name: z.string().min(1, { message: "Full Name is required" }),
    password: z
      .string()
      .min(1, { message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),
    confirm_password: z
      .string()
      .min(1, { message: "Password confirmation is required" }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "The passwords don't match",
    path: ["confirm_password"],
  })

type FormData = z.infer<typeof formSchema>

type SignupSearch = {
  email?: string
}

export const Route = createFileRoute("/signup")({
  component: SignUp,
  validateSearch: (search: Record<string, unknown>): SignupSearch => ({
    email: (search.email as string) || undefined,
  }),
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
        title: "Sign Up — Propel",
      },
    ],
  }),
})

function SignUp() {
  const search = Route.useSearch()
  const { signUpMutation } = useAuth()
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      email: search.email || "",
      full_name: "",
      password: "",
      confirm_password: "",
    },
  })

  const onSubmit = (data: FormData) => {
    if (signUpMutation.isPending) return

    // exclude confirm_password from submission data
    const { confirm_password: _confirm_password, ...submitData } = data
    signUpMutation.mutate(submitData)
  }

  return (
    <AuthLayout>
      <div className="space-y-6 font-sans-arimo">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#EEFF2B] text-[#111A11] border border-[#111A11] text-[10px] font-black uppercase tracking-wider mb-1">
            <span>Portfolio Access</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111A11] font-serif-merriweather">
            Claim Workspace
          </h1>
          <p className="text-xs sm:text-sm text-[#111A11]/70 font-semibold">
            Instant registration — zero email verification required
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="signup-full-name"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Full Name
            </label>
            <div className="relative flex items-center">
              <User className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="signup-full-name"
                type="text"
                required
                placeholder="e.g. Alex Rivera"
                {...form.register("full_name")}
                className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/40 font-sans-arimo"
              />
            </div>
            {form.formState.errors.full_name && (
              <p className="text-xs text-red-600 font-bold mt-1">
                {form.formState.errors.full_name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="signup-email"
                type="email"
                required
                placeholder="alex@example.com"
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

          <div>
            <label
              htmlFor="signup-password"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Password (Min 8 Characters)
            </label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="signup-password"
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

          <div>
            <label
              htmlFor="signup-confirm-password"
              className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
            >
              Confirm Password
            </label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
              <input
                id="signup-confirm-password"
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

          <div className="p-3 bg-[#EEFF2B]/40 border border-[#111A11] flex items-center gap-2 text-[11px] text-[#111A11] font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#4A9413] shrink-0" />
            <span>
              Instant access: You will be automatically logged in upon signup.
            </span>
          </div>

          <button
            type="submit"
            disabled={signUpMutation.isPending}
            className="w-full py-3 px-4 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer disabled:opacity-60 mt-2"
          >
            <span>
              {signUpMutation.isPending
                ? "Creating Workspace..."
                : "Create Free Account"}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="text-center pt-2 text-xs font-semibold text-[#111A11]/70 border-t border-[#111A11]/15">
          Already have an account?{" "}
          <RouterLink
            to="/login"
            className="text-[#4A9413] font-black underline underline-offset-4 hover:text-[#111A11]"
          >
            Sign in here
          </RouterLink>
        </div>
      </div>
    </AuthLayout>
  )
}
