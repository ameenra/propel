import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { FAQSection } from "@/components/Landing/FAQSection"
import { InteractiveTrackerDemo } from "@/components/Landing/InteractiveTrackerDemo"
import { LandingFooter } from "@/components/Landing/LandingFooter"
import { LandingHero } from "@/components/Landing/LandingHero"
import { LandingNavbar } from "@/components/Landing/LandingNavbar"
import { SignUpModal } from "@/components/Landing/SignUpModal"
import { Testimonials } from "@/components/Landing/Testimonials"
import { isLoggedIn } from "@/hooks/useAuth"

export const Route = createFileRoute("/")({
  component: PublicLandingPage,
  head: () => ({
    meta: [
      {
        title: "Propel — The Modern Job Tracking Platform",
      },
    ],
  }),
})

function PublicLandingPage() {
  const navigate = useNavigate()
  const [isSignUpOpen, setIsSignUpOpen] = useState(false)
  const [isLoginMode, setIsLoginMode] = useState(false)
  const [signupEmail, setSignupEmail] = useState("")

  const handleOpenSignUp = (email?: string) => {
    if (isLoggedIn()) {
      navigate({ to: "/dashboard" as any })
      return
    }
    if (email) {
      setSignupEmail(email)
    }
    setIsLoginMode(false)
    setIsSignUpOpen(true)
  }

  const handleOpenLogin = () => {
    if (isLoggedIn()) {
      navigate({ to: "/dashboard" as any })
      return
    }
    setIsLoginMode(true)
    setIsSignUpOpen(true)
  }

  const handleCloseSignUp = () => {
    setIsSignUpOpen(false)
  }

  const scrollToDemo = () => {
    const demoElement = document.getElementById("demo")
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-[#F9E5E5] text-[#111A11] font-sans-arimo antialiased selection:bg-[#EEFF2B] selection:text-[#111A11]">
      {/* Navigation Bar */}
      <LandingNavbar
        onOpenSignUp={() => handleOpenSignUp()}
        onOpenLogin={handleOpenLogin}
      />

      {/* Main Landing Content */}
      <main id="main-content">
        {/* Vibrant Hero Section */}
        <LandingHero
          onOpenSignUp={handleOpenSignUp}
          onExploreDemo={scrollToDemo}
        />

        {/* Live Interactive Kanban Demo */}
        <InteractiveTrackerDemo onOpenSignUp={() => handleOpenSignUp()} />

        {/* Candidate Testimonials & Social Proof */}
        <Testimonials onOpenSignUp={() => handleOpenSignUp()} />

        {/* Frequently Asked Questions */}
        <FAQSection />
      </main>

      {/* Global Footer */}
      <LandingFooter onOpenSignUp={() => handleOpenSignUp()} />

      {/* Interactive Sign-Up & Login Modal */}
      <SignUpModal
        isOpen={isSignUpOpen}
        onClose={handleCloseSignUp}
        initialEmail={signupEmail}
        isLoginMode={isLoginMode}
      />
    </div>
  )
}
