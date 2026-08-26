import { Link } from "@tanstack/react-router"
import { AlertTriangle, RotateCcw } from "lucide-react"

const ErrorComponent = () => {
  return (
    <div
      className="min-h-screen bg-[#F9E5E5] text-[#111A11] flex items-center justify-center p-4 font-sans-arimo selection:bg-[#EEFF2B]"
      data-testid="error-component"
    >
      <div className="max-w-md w-full p-8 bg-white border-2 border-red-600 shadow-[8px_8px_0px_0px_#111A11] text-center space-y-5">
        <div className="w-16 h-16 bg-red-100 text-red-600 border-2 border-red-600 shadow-[3px_3px_0px_0px_#111A11] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>

        <div>
          <h2 className="text-2xl font-black text-[#111A11] font-serif-merriweather">
            Unexpected Error
          </h2>
          <p className="text-xs sm:text-sm text-[#111A11]/70 font-semibold mt-2">
            Something went wrong while rendering this view. Please refresh or
            navigate back to safety.
          </p>
        </div>

        <div className="pt-2 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#EEFF2B] text-[#111A11] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reload Page</span>
          </button>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111A11] text-[#EEFF2B] font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#4A9413] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
          >
            <span>Dashboard →</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ErrorComponent
