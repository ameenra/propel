import { Link } from "@tanstack/react-router"
import { PropelLogo } from "@/components/Landing/PropelLogo"
import { cn } from "@/lib/utils"

interface LogoProps {
  variant?: "full" | "icon" | "responsive"
  className?: string
  asLink?: boolean
  theme?: "dark" | "light"
}

export function Logo({
  variant = "full",
  className,
  asLink = true,
  theme = "dark",
}: LogoProps) {
  const content =
    variant === "responsive" ? (
      <div className={cn("flex items-center", className)}>
        <div className="group-data-[collapsible=icon]:hidden">
          <PropelLogo size="md" theme={theme} showTagline={false} />
        </div>
        <div className="hidden group-data-[collapsible=icon]:block">
          <div className="w-8 h-8 bg-[#4A9413] border-2 border-[#111A11] flex items-center justify-center shadow-[2px_2px_0px_0px_#111A11]">
            <div className="w-4 h-4 bg-[#EEFF2B] rotate-45 border border-[#111A11]" />
          </div>
        </div>
      </div>
    ) : variant === "icon" ? (
      <div
        className={cn(
          "w-8 h-8 bg-[#4A9413] border-2 border-[#111A11] flex items-center justify-center shadow-[2px_2px_0px_0px_#111A11]",
          className,
        )}
      >
        <div className="w-4 h-4 bg-[#EEFF2B] rotate-45 border border-[#111A11]" />
      </div>
    ) : (
      <div className={cn("inline-flex items-center", className)}>
        <PropelLogo size="md" theme={theme} showTagline={false} />
      </div>
    )

  if (!asLink) {
    return content
  }

  return (
    <Link to="/dashboard" className="focus:outline-none">
      {content}
    </Link>
  )
}
