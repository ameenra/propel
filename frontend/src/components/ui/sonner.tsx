"use client"

import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2,
} from "lucide-react"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      position="top-right"
      className="toaster group"
      toastOptions={{
        unstyled: true,
        className: "flex justify-end w-full",
      }}
      icons={{
        success: <CheckCircle2 className="w-4 h-4 text-[#4A9413]" />,
        info: <Info className="w-4 h-4 text-[#111A11]" />,
        warning: <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />,
        error: <AlertCircle className="w-4 h-4 text-[#EF4444]" />,
        loading: <Loader2 className="w-4 h-4 animate-spin text-[#4A9413]" />,
      }}
      {...props}
    />
  )
}

export { Toaster }
