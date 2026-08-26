import { useQuery } from "@tanstack/react-query"
import { createFileRoute } from "@tanstack/react-router"
import { Kanban, ListFilter, RefreshCw, Sparkles } from "lucide-react"
import { useState } from "react"

import { JobapplicationsService } from "@/client"
import { AddJobApplication } from "@/components/Dashboard/AddJobApplication"
import { DashboardRoiCalculator } from "@/components/Dashboard/DashboardRoiCalculator"
import { JobApplicationsBoard } from "@/components/Dashboard/JobApplicationsBoard"
import { JobApplicationsTable } from "@/components/Dashboard/JobApplicationsTable"
import { PipelineScoreboard } from "@/components/Dashboard/PipelineScoreboard"
import useAuth from "@/hooks/useAuth"

export const Route = createFileRoute("/_layout/dashboard")({
  component: DashboardPage,
  head: () => ({
    meta: [
      {
        title: "Pipeline Dashboard — Propel",
      },
    ],
  }),
})

type DashboardView = "kanban" | "table" | "calculator"

function DashboardPage() {
  const { user: currentUser } = useAuth()
  const [activeView, setActiveView] = useState<DashboardView>("kanban")

  const {
    data: applicationsData,
    isLoading,
    isRefetching,
    refetch,
  } = useQuery({
    queryKey: ["jobapplications"],
    queryFn: async () =>
      (
        await JobapplicationsService.readJobapplications({
          query: { skip: 0, limit: 100 },
        })
      ).data,
  })

  const applications = applicationsData?.data || []

  return (
    <div className="space-y-6">
      {/* Top Greeting & Action Banner */}
      <div className="p-6 sm:p-8 bg-[#111A11] text-[#F9E5E5] border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#4A9413] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#4A9413] border-2 border-[#EEFF2B] text-[#EEFF2B] text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#EEFF2B]">
            <span className="w-2 h-2 bg-[#EEFF2B] rotate-45" />
            <span>Active Job Pipeline</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#F9E5E5] font-serif-merriweather">
            Welcome back,{" "}
            {currentUser?.full_name?.split(" ")[0] ||
              currentUser?.email?.split("@")[0] ||
              "Candidate"}
            ! 👋
          </h1>
          <p className="text-xs sm:text-sm text-[#F9E5E5]/75 font-sans-arimo max-w-xl">
            Track applications across all stages, manage interview cheat sheets,
            and optimize your offer negotiation package.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 z-10">
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isRefetching}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#182418] hover:bg-[#203020] text-[#F9E5E5] border-2 border-[#2D452D] hover:border-[#4A9413] font-black text-xs uppercase tracking-wider cursor-pointer shadow-[2px_2px_0px_0px_#111A11] transition-all"
            title="Refresh Pipeline"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-[#EEFF2B] ${isRefetching ? "animate-spin" : ""}`}
            />
            <span>Sync</span>
          </button>

          <AddJobApplication />
        </div>
      </div>

      {/* Real-time Metric Scoreboard */}
      <PipelineScoreboard applications={applications} />

      {/* View Switcher Tabs Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b-2 border-[#111A11]/15">
        <div className="inline-flex items-center p-1 bg-white border-2 border-[#111A11] shadow-[3px_3px_0px_0px_#111A11]">
          <button
            type="button"
            onClick={() => setActiveView("kanban")}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeView === "kanban"
                ? "bg-[#111A11] text-[#EEFF2B]"
                : "text-[#111A11]/70 hover:text-[#111A11]"
            }`}
          >
            <Kanban className="w-3.5 h-3.5" />
            <span>Kanban Pipeline</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView("table")}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeView === "table"
                ? "bg-[#111A11] text-[#EEFF2B]"
                : "text-[#111A11]/70 hover:text-[#111A11]"
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
            <span>Table View ({applications.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView("calculator")}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeView === "calculator"
                ? "bg-[#111A11] text-[#EEFF2B]"
                : "text-[#111A11]/70 hover:text-[#111A11]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#4A9413]" />
            <span>ROI & Counter-Offers</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      {isLoading ? (
        <div className="py-24 text-center bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11]">
          <div className="w-10 h-10 border-4 border-[#111A11] border-t-[#4A9413] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm font-black uppercase tracking-wider text-[#111A11]">
            Loading Your Pipeline Workspace...
          </p>
        </div>
      ) : activeView === "kanban" ? (
        <JobApplicationsBoard applications={applications} />
      ) : activeView === "table" ? (
        <JobApplicationsTable applications={applications} />
      ) : (
        <DashboardRoiCalculator applications={applications} />
      )}
    </div>
  )
}
