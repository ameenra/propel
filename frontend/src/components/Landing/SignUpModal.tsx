import { useNavigate } from "@tanstack/react-router"
import confetti from "canvas-confetti"
import {
  Briefcase,
  CheckCircle2,
  Lock,
  Mail,
  ShieldCheck,
  User,
  X,
  Zap,
} from "lucide-react"
import { motion } from "motion/react"
import type React from "react"
import { useEffect, useState } from "react"
import useAuth from "@/hooks/useAuth"
import { PropelLogo } from "./PropelLogo"

interface SignUpModalProps {
  isOpen: boolean
  onClose: () => void
  initialEmail?: string
  isLoginMode?: boolean
}

export const SignUpModal: React.FC<SignUpModalProps> = ({
  isOpen,
  onClose,
  initialEmail = "",
  isLoginMode = false,
}) => {
  const navigate = useNavigate()
  const { signUpMutation, loginMutation } = useAuth()
  const [isLogin, setIsLogin] = useState(isLoginMode)
  const [email, setEmail] = useState(initialEmail)
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [targetRole, setTargetRole] = useState("Software Engineering")
  const [submitted, setSubmitted] = useState(false)

  const isPending = signUpMutation.isPending || loginMutation.isPending

  useEffect(() => {
    setIsLogin(isLoginMode)
  }, [isLoginMode])

  useEffect(() => {
    if (initialEmail) {
      setEmail(initialEmail)
    }
  }, [initialEmail])

  useEffect(() => {
    if (submitted) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#4A9413", "#EEFF2B", "#F9E5E5"],
      })
    }
  }, [submitted])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isPending) return

    if (isLogin) {
      loginMutation.mutate(
        { username: email, password },
        {
          onSuccess: () => {
            onClose()
            navigate({ to: "/dashboard" })
          },
        },
      )
    } else {
      signUpMutation.mutate(
        {
          email,
          password,
          full_name: name || "Portfolio Reviewer",
        },
        {
          onSuccess: () => {
            setSubmitted(true)
          },
        },
      )
    }
  }

  const handleEnterDashboard = () => {
    setSubmitted(false)
    onClose()
    navigate({ to: "/dashboard" })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A11]/85 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-md bg-white border-2 border-[#111A11] p-6 sm:p-8 shadow-[12px_12px_0px_0px_#111A11] relative overflow-hidden my-8"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-[#F9E5E5] text-[#111A11] hover:bg-[#EEFF2B] border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none cursor-pointer transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="text-center mb-6">
              <div className="flex justify-center mb-3">
                <PropelLogo size="lg" theme="light" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#111A11] font-serif-merriweather">
                {isLogin
                  ? "Welcome Back to Propel"
                  : "Claim Your Free Workspace"}
              </h3>
              <p className="text-xs sm:text-sm text-[#111A11]/70 mt-1 font-sans-arimo font-medium">
                {isLogin
                  ? "Access your active job search board and interview notes"
                  : "Instant signup for portfolio showcase — zero email verification required"}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label
                    htmlFor="signup-full-name"
                    className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                  >
                    Your Full Name
                  </label>
                  <div className="relative flex items-center">
                    <User className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
                    <input
                      id="signup-full-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/50 font-sans-arimo"
                    />
                  </div>
                </div>
              )}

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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/50 font-sans-arimo"
                  />
                </div>
              </div>

              {!isLogin && (
                <div>
                  <label
                    htmlFor="signup-role-focus"
                    className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                  >
                    Primary Career Focus
                  </label>
                  <div className="relative flex items-center">
                    <Briefcase className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
                    <select
                      id="signup-role-focus"
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/50 font-sans-arimo"
                    >
                      <option value="Software Engineering">
                        Software Engineering & Architecture
                      </option>
                      <option value="Product Design">
                        Product & UI/UX Design
                      </option>
                      <option value="Product Management">
                        Product Management (PM / GPM)
                      </option>
                      <option value="Data & AI">
                        Data Science & AI / ML Engineering
                      </option>
                      <option value="Executive / Leadership">
                        Engineering Leadership & Executive
                      </option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="signup-password"
                  className="block text-xs font-black uppercase tracking-wider text-[#111A11] mb-1.5"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="w-4 h-4 text-[#4A9413] absolute left-3.5" />
                  <input
                    id="signup-password"
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-sm text-[#111A11] focus:outline-none focus:bg-[#F9E5E5]/50 font-sans-arimo"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full py-3.5 px-4 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#111A11] border-2 border-[#111A11] cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all mt-3"
              >
                {isPending ? (
                  <span>Authenticating...</span>
                ) : (
                  <span>
                    {isLogin
                      ? "Sign In to Workspace →"
                      : "Create Free Account →"}
                  </span>
                )}
              </button>
            </form>

            {/* Toggle Login / Signup */}
            <div className="mt-5 text-center text-xs text-[#111A11]/70 font-medium">
              {isLogin ? (
                <>
                  Don't have a Propel workspace?{" "}
                  <button
                    type="button"
                    onClick={() => setIsLogin(false)}
                    className="text-[#4A9413] font-black hover:underline cursor-pointer"
                  >
                    Sign up free
                  </button>
                </>
              ) : (
                <>
                  Already tracking with Propel?{" "}
                  <button
                    type="button"
                    onClick={() => setIsLogin(true)}
                    className="text-[#4A9413] font-black hover:underline cursor-pointer"
                  >
                    Log in here
                  </button>
                </>
              )}
            </div>

            <div className="mt-4 pt-4 border-t-2 border-[#111A11]/15 flex items-center justify-center gap-2 text-[11px] text-[#111A11]/60 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#4A9413]" />
              <span>Instant Portfolio Access • Zero Verification Barrier</span>
            </div>
          </div>
        ) : (
          /* Submission Success State */
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 bg-[#4A9413] text-[#EEFF2B] flex items-center justify-center mx-auto border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black text-[#111A11] font-serif-merriweather">
              Workspace Initialized! 🎉
            </h3>

            <p className="text-sm text-[#111A11]/80 font-sans-arimo max-w-xs mx-auto">
              Welcome aboard{name ? `, ${name}` : ""}! Your personal pipeline
              for{" "}
              <span className="text-[#4A9413] font-black">{targetRole}</span>{" "}
              has been provisioned.
            </p>

            <div className="p-4 bg-[#F9E5E5] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] text-left text-xs text-[#111A11] space-y-2">
              <div className="flex items-center gap-2 text-[#4A9413] font-black uppercase tracking-wider">
                <Zap className="w-4 h-4" /> Portfolio Showcase Mode Active:
              </div>
              <p className="font-medium">
                • You are immediately authenticated and ready to manage jobs.
              </p>
              <p className="font-medium">
                • You can log in anytime with these exact same credentials.
              </p>
            </div>

            <button
              type="button"
              onClick={handleEnterDashboard}
              className="w-full py-3.5 px-4 bg-[#111A11] hover:bg-[#203020] text-[#EEFF2B] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#4A9413] cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              Enter Live Pipeline Dashboard →
            </button>
          </div>
        )}
      </motion.div>
    </div>
  )
}
