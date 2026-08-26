import { ShieldCheck } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-[#111A11]/15 py-4 px-2 font-sans-arimo">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row text-xs text-[#111A11]/70">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-[#4A9413] rotate-45" />
          <span className="font-bold text-[#111A11]">Propel</span>
          <span>— Candidate Career Operating System © {currentYear}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#111A11]/60">
          <ShieldCheck className="w-3.5 h-3.5 text-[#4A9413]" />
          <span>256-bit Secure • Zero Recruiter Data Sharing</span>
        </div>
      </div>
    </footer>
  )
}
