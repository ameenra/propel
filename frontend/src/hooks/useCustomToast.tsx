import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
} from "lucide-react"
import { toast } from "sonner"

type ToastType = "success" | "error" | "warning" | "info"

interface NeoToastProps {
  id: string | number
  type: ToastType
  title: string
  description: string
}

function NeoToast({ id, type, title, description }: NeoToastProps) {
  const config = {
    success: {
      badge: "SUCCESS",
      badgeBg: "bg-[#EEFF2B]",
      badgeText: "text-[#111A11]",
      iconBg: "bg-[#4A9413]",
      iconColor: "text-[#EEFF2B]",
      icon: CheckCircle2,
      shadowColor: "#111A11",
    },
    error: {
      badge: "ERROR",
      badgeBg: "bg-[#EF4444]",
      badgeText: "text-white",
      iconBg: "bg-[#EF4444]",
      iconColor: "text-white",
      icon: AlertOctagon,
      shadowColor: "#EF4444",
    },
    warning: {
      badge: "WARNING",
      badgeBg: "bg-[#F59E0B]",
      badgeText: "text-[#111A11]",
      iconBg: "bg-[#F59E0B]",
      iconColor: "text-[#111A11]",
      icon: AlertTriangle,
      shadowColor: "#F59E0B",
    },
    info: {
      badge: "INFO",
      badgeBg: "bg-[#111A11]",
      badgeText: "text-[#EEFF2B]",
      iconBg: "bg-[#111A11]",
      iconColor: "text-[#EEFF2B]",
      icon: Info,
      shadowColor: "#4A9413",
    },
  }[type]

  const Icon = config.icon

  return (
    <div
      role="alert"
      className="w-full max-w-[360px] sm:max-w-[420px] bg-white border-2 border-[#111A11] p-4 flex items-start gap-3 relative font-sans-arimo select-none"
      style={{
        boxShadow: `5px 5px 0px 0px ${config.shadowColor}`,
      }}
    >
      {/* Type Icon Badge */}
      <div
        className={`w-8 h-8 ${config.iconBg} border-2 border-[#111A11] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#111A11]`}
      >
        <Icon className={`w-4 h-4 ${config.iconColor}`} />
      </div>

      {/* Message Body */}
      <div className="flex-1 min-w-0 pr-1">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span
            className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 border border-[#111A11] ${config.badgeBg} ${config.badgeText}`}
          >
            {config.badge}
          </span>
          <h4 className="text-xs font-black text-[#111A11] truncate tracking-tight uppercase">
            {title}
          </h4>
        </div>
        <p className="text-xs text-[#111A11]/85 font-medium leading-snug break-words">
          {description}
        </p>
      </div>

      {/* Dismiss Button */}
      <button
        type="button"
        onClick={() => toast.dismiss(id)}
        aria-label="Dismiss notification"
        className="w-6 h-6 bg-white hover:bg-[#F9E5E5] border border-[#111A11] text-[#111A11] flex items-center justify-center shrink-0 cursor-pointer shadow-[1px_1px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

const useCustomToast = () => {
  const showSuccessToast = (
    description: string,
    title = "Operation Successful",
  ) => {
    toast.custom((t) => (
      <NeoToast id={t} type="success" title={title} description={description} />
    ))
  }

  const showErrorToast = (description: string, title = "Action Failed") => {
    toast.custom((t) => (
      <NeoToast id={t} type="error" title={title} description={description} />
    ))
  }

  const showWarningToast = (description: string, title = "Attention") => {
    toast.custom((t) => (
      <NeoToast id={t} type="warning" title={title} description={description} />
    ))
  }

  const showInfoToast = (description: string, title = "Notice") => {
    toast.custom((t) => (
      <NeoToast id={t} type="info" title={title} description={description} />
    ))
  }

  return { showSuccessToast, showErrorToast, showWarningToast, showInfoToast }
}

export default useCustomToast
