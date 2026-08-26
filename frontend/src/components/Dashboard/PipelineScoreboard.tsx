import { Briefcase, CheckCircle2, DollarSign, TrendingUp } from "lucide-react"
import type React from "react"
import type { JobApplicationPublic } from "@/client"

interface PipelineScoreboardProps {
  applications: JobApplicationPublic[]
}

export const PipelineScoreboard: React.FC<PipelineScoreboardProps> = ({
  applications,
}) => {
  const totalApps = applications.length
  const waitingApps = applications.filter(
    (a) => a.stage === "Waiting" || !a.stage,
  ).length
  const inLoops = applications.filter(
    (a) => a.stage === "Scheduled" || a.stage === "Interviewed",
  ).length
  const offers = applications.filter((a) => a.stage === "Accepted").length

  const responseRate =
    totalApps > 0 ? Math.round(((inLoops + offers) / totalApps) * 100) : 0

  // Calculate highest offer or top compensation in pipeline
  const offersWithComp = applications
    .filter((a) => a.stage === "Accepted" && a.salary)
    .map((a) => a.salary || "")

  const topOfferText =
    offersWithComp.length > 0
      ? offersWithComp[0]
      : offers > 0
        ? "Offer Pending"
        : "$0"

  const metrics = [
    {
      title: "Total Tracked Roles",
      value: totalApps.toString(),
      subtext: `${waitingApps} currently in queue`,
      icon: Briefcase,
      color: "bg-white text-[#111A11] border-[#111A11]",
      shadow: "shadow-[4px_4px_0px_0px_#111A11]",
      iconBg: "bg-[#F9E5E5] text-[#111A11]",
    },
    {
      title: "Active Interview Loops",
      value: inLoops.toString(),
      subtext: "Screens & final onsite rounds",
      icon: TrendingUp,
      color: "bg-[#111A11] text-[#F9E5E5] border-[#111A11]",
      shadow: "shadow-[4px_4px_0px_0px_#4A9413]",
      iconBg: "bg-[#182418] text-[#EEFF2B]",
    },
    {
      title: "Screen / Offer Rate",
      value: `${responseRate}%`,
      subtext: "Market response conversion",
      icon: CheckCircle2,
      color: "bg-white text-[#111A11] border-[#111A11]",
      shadow: "shadow-[4px_4px_0px_0px_#111A11]",
      iconBg: "bg-[#EEFF2B] text-[#111A11]",
    },
    {
      title: "Offers Received",
      value: offers.toString(),
      subtext: offers > 0 ? `Top: ${topOfferText}` : "Ready to negotiate",
      icon: DollarSign,
      color: "bg-[#4A9413] text-[#EEFF2B] border-[#111A11]",
      shadow: "shadow-[4px_4px_0px_0px_#111A11]",
      iconBg: "bg-[#111A11] text-[#EEFF2B]",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metrics.map((m) => {
        const Icon = m.icon
        return (
          <div
            key={m.title}
            className={`p-5 border-2 ${m.color} ${m.shadow} flex flex-col justify-between transition-transform hover:-translate-y-0.5`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-black uppercase tracking-wider opacity-85 font-sans-arimo">
                {m.title}
              </span>
              <div className={`p-2 border-2 border-[#111A11] ${m.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black font-serif-merriweather tracking-tight">
                {m.value}
              </div>
              <p className="text-xs font-semibold mt-1 opacity-75 font-sans-arimo">
                {m.subtext}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
