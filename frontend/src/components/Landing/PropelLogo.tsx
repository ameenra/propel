import type React from "react"

interface PropelLogoProps {
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
  showTagline?: boolean
  theme?: "dark" | "light"
}

export const PropelLogo: React.FC<PropelLogoProps> = ({
  className = "",
  size = "md",
  showTagline = false,
  theme = "dark",
}) => {
  const sizeMap = {
    sm: "text-xl tracking-tighter",
    md: "text-2xl tracking-tighter",
    lg: "text-3xl tracking-tighter",
    xl: "text-4xl sm:text-5xl tracking-tighter",
  }

  const textColor = theme === "dark" ? "text-[#F9E5E5]" : "text-[#111A11]"

  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      {/* Brand Icon / Glyph with Geometric accent */}
      <div className="relative flex items-center justify-center">
        <div className="w-8 h-8 bg-[#4A9413] rotate-12 flex items-center justify-center shadow-sm border border-[#111A11]/20 transition-transform duration-300 group-hover:rotate-45">
          <div className="w-4 h-4 bg-[#EEFF2B] -rotate-12 transition-transform duration-300 group-hover:-rotate-45 flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-[#111A11]" />
          </div>
        </div>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col">
        <div className="flex items-center">
          <span
            className={`font-sans-arimo font-black uppercase ${sizeMap[size]} ${textColor} transition-colors tracking-tighter`}
            style={{ letterSpacing: "-0.05em" }}
          >
            propel<span className="text-[#4A9413]">.</span>
          </span>
        </div>
        {showTagline && (
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#4A9413] -mt-1">
            Career Tracker
          </span>
        )}
      </div>
    </div>
  )
}
