import { useNavigate } from "@tanstack/react-router"
import {
  ArrowRight,
  Briefcase,
  Layers,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import type React from "react"
import { useEffect, useState } from "react"
import { isLoggedIn } from "@/hooks/useAuth"
import { PropelLogo } from "./PropelLogo"

interface NavbarProps {
  onOpenSignUp: () => void
  onOpenLogin: () => void
}

export const LandingNavbar: React.FC<NavbarProps> = ({
  onOpenSignUp,
  onOpenLogin,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const authenticated = isLoggedIn()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const navLinks = [
    { name: "Features", href: "#features", icon: Layers },
    { name: "Live Pipeline", href: "#demo", icon: Briefcase },
    { name: "Why Propel", href: "#success-points", icon: TrendingUp },
    { name: "ROI Calculator", href: "#calculator", icon: Zap },
    { name: "Wall of Love", href: "#testimonials", icon: Sparkles },
    { name: "Pricing", href: "#pricing", icon: ShieldCheck },
  ]

  const handleLinkClick = (href: string) => {
    setIsOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleGoDashboard = () => {
    navigate({ to: "/dashboard" as any })
  }

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F9E5E5]/95 backdrop-blur-md border-b-2 border-[#111A11] shadow-[0_4px_20px_rgba(17,26,17,0.08)] py-3"
            : "bg-[#F9E5E5] border-b border-[#111A11]/15 py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="/"
              id="nav-brand-link"
              className="group flex items-center focus:outline-none focus:ring-2 focus:ring-[#111A11] p-1 transition-all"
            >
              <PropelLogo size="md" theme="light" />
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 font-medium text-xs uppercase tracking-widest text-[#111A11]">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="hover:text-[#4A9413] transition-colors duration-150 py-1"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              {authenticated ? (
                <button
                  type="button"
                  id="nav-dashboard-btn"
                  onClick={handleGoDashboard}
                  className="bg-[#111A11] text-[#EEFF2B] px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#4A9413] transition-colors shadow-[4px_4px_0px_0px_#4A9413] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none cursor-pointer flex items-center gap-2"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Open Dashboard</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    id="nav-login-btn"
                    onClick={onOpenLogin}
                    className="text-xs font-bold uppercase tracking-widest text-[#111A11] hover:text-[#4A9413] px-3 py-2 transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>

                  <button
                    type="button"
                    id="nav-signup-btn"
                    onClick={onOpenSignUp}
                    className="bg-[#111A11] text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#4A9413] transition-colors shadow-[4px_4px_0px_0px_#4A9413] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none cursor-pointer flex items-center gap-2"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex items-center gap-2 lg:hidden">
              {authenticated ? (
                <button
                  type="button"
                  onClick={handleGoDashboard}
                  className="sm:inline-flex hidden text-xs font-bold uppercase tracking-wider bg-[#111A11] text-[#EEFF2B] px-3 py-1.5 hover:bg-[#4A9413]"
                >
                  Dashboard
                </button>
              ) : (
                <button
                  type="button"
                  id="mobile-quick-signup-btn"
                  onClick={onOpenSignUp}
                  className="sm:inline-flex hidden text-xs font-bold uppercase tracking-wider bg-[#111A11] text-white px-3 py-1.5 hover:bg-[#4A9413]"
                >
                  Get Started
                </button>
              )}

              <button
                type="button"
                id="mobile-menu-toggle-btn"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label="Toggle navigation menu"
                className="p-2 bg-[#F9E5E5] border-2 border-[#111A11] text-[#111A11] hover:bg-[#EEFF2B] focus:outline-none transition-all cursor-pointer shadow-[2px_2px_0px_0px_#111A11]"
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#111A11]/70 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Slide-In Drawer from Right */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#F9E5E5] border-l-2 border-[#111A11] z-50 flex flex-col justify-between p-6 shadow-2xl overflow-y-auto lg:hidden text-[#111A11]"
            >
              {/* Drawer Header */}
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#111A11]/15">
                  <PropelLogo size="md" theme="light" />
                  <button
                    type="button"
                    id="mobile-menu-close-btn"
                    onClick={() => setIsOpen(false)}
                    className="p-2 bg-[#F9E5E5] border-2 border-[#111A11] text-[#111A11] hover:bg-[#EEFF2B] cursor-pointer shadow-[2px_2px_0px_0px_#111A11]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Badge Note */}
                <div className="my-4 p-3 bg-[#EEFF2B] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 bg-[#4A9413] rotate-45" />
                  <span className="text-xs text-[#111A11] font-bold uppercase tracking-wider">
                    50,000+ Active Job Hunters
                  </span>
                </div>

                {/* Nav Links List */}
                <div className="space-y-2 mt-4">
                  {navLinks.map((link) => {
                    const IconComponent = link.icon
                    return (
                      <button
                        key={link.name}
                        type="button"
                        id={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                        onClick={() => handleLinkClick(link.href)}
                        className="w-full flex items-center justify-between p-3 text-left text-sm font-bold uppercase tracking-wider text-[#111A11] hover:bg-[#EEFF2B] border border-transparent hover:border-[#111A11] transition-all group cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 bg-[#111A11] text-white flex items-center justify-center">
                            <IconComponent className="w-3.5 h-3.5" />
                          </div>
                          <span>{link.name}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#4A9413]" />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Bottom Drawer Actions */}
              <div className="pt-6 border-t-2 border-[#111A11] space-y-3">
                {authenticated ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false)
                      handleGoDashboard()
                    }}
                    className="w-full py-4 px-4 bg-[#111A11] text-[#EEFF2B] font-black uppercase tracking-tight flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#4A9413] border-2 border-[#111A11] cursor-pointer text-sm active:translate-x-0.5 active:translate-y-0.5 transition-all"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Open Dashboard →</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      id="mobile-drawer-signup-btn"
                      onClick={() => {
                        setIsOpen(false)
                        onOpenSignUp()
                      }}
                      className="w-full py-4 px-4 bg-[#4A9413] text-[#EEFF2B] font-black uppercase tracking-tight flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#111A11] border-2 border-[#111A11] cursor-pointer text-sm active:translate-x-0.5 active:translate-y-0.5 transition-all"
                    >
                      <span>Create Free Account →</span>
                    </button>

                    <button
                      type="button"
                      id="mobile-drawer-login-btn"
                      onClick={() => {
                        setIsOpen(false)
                        onOpenLogin()
                      }}
                      className="w-full py-3 px-4 bg-[#F9E5E5] text-[#111A11] font-bold uppercase tracking-widest text-xs text-center border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer hover:bg-[#EEFF2B] transition-colors"
                    >
                      Sign In
                    </button>
                  </>
                )}

                <div className="flex items-center justify-center gap-2 text-[10px] uppercase font-bold tracking-widest text-[#111A11]/60 pt-2">
                  <span>No credit card required</span>
                  <span>•</span>
                  <span>Instant setup</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
