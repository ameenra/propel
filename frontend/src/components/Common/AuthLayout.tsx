import { PropelLogo } from "@/components/Landing/PropelLogo"
import { Footer } from "./Footer"

interface AuthLayoutProps {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2 bg-[#F9E5E5] text-[#111A11] font-sans-arimo selection:bg-[#EEFF2B] selection:text-[#111A11]">
      {/* Brand Hero Panel */}
      <div className="bg-[#111A11] border-r-2 border-[#111A11] relative hidden lg:flex lg:flex-col lg:items-center lg:justify-center p-12 text-[#F9E5E5]">
        <div className="max-w-md space-y-6 text-center">
          <div className="flex justify-center">
            <PropelLogo size="lg" theme="dark" showTagline={true} />
          </div>
          <p className="text-sm text-[#F9E5E5]/75 font-sans-arimo leading-relaxed font-medium">
            The modern operating system for ambitious candidates. Track
            applications, streamline interview prep, and negotiate 6-figure
            offers without spreadsheet chaos.
          </p>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#4A9413] border-2 border-[#EEFF2B] text-[#EEFF2B] text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#EEFF2B]">
            <span className="w-2 h-2 bg-[#EEFF2B] rotate-45" />
            <span>Portfolio Showcase • Instant Access</span>
          </div>
        </div>
      </div>

      {/* Main Form Panel */}
      <div className="flex flex-col justify-between gap-6 p-6 sm:p-10">
        <div className="lg:hidden flex justify-center pt-2">
          <PropelLogo size="md" theme="light" />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md bg-white border-2 border-[#111A11] p-6 sm:p-8 shadow-[8px_8px_0px_0px_#111A11]">
            {children}
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}
