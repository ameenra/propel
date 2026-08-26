import { Link } from "@tanstack/react-router"
import { ArrowLeft, Compass } from "lucide-react"

const NotFound = () => {
  return (
    <div
      className="min-h-screen bg-[#F9E5E5] text-[#111A11] flex items-center justify-center p-4 font-sans-arimo selection:bg-[#EEFF2B]"
      data-testid="not-found"
    >
      <div className="max-w-md w-full p-8 bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] text-center space-y-5">
        <div className="w-16 h-16 bg-[#EEFF2B] text-[#111A11] border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#4A9413] flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8 text-[#4A9413]" />
        </div>

        <div>
          <span className="text-6xl sm:text-7xl font-black font-serif-merriweather text-[#111A11] block">
            404
          </span>
          <h2 className="text-xl font-black text-[#111A11] font-serif-merriweather mt-1">
            Page Not Found
          </h2>
          <p className="text-xs sm:text-sm text-[#111A11]/70 font-semibold mt-2">
            The page you are looking for has been moved, removed, or never
            existed in the pipeline.
          </p>
        </div>

        <div className="pt-2">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4A9413] hover:bg-[#58b017] text-[#EEFF2B] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
