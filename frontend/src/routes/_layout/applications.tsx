import { useQuery } from "@tanstack/react-query"
import { createFileRoute } from "@tanstack/react-router"
import { ListFilter } from "lucide-react"

import { JobapplicationsService } from "@/client"
import { AddJobApplication } from "@/components/Dashboard/AddJobApplication"
import { JobApplicationsTable } from "@/components/Dashboard/JobApplicationsTable"

export const Route = createFileRoute("/_layout/applications")({
  component: ApplicationsPage,
  head: () => ({
    meta: [
      {
        title: "All Applications — Propel",
      },
    ],
  }),
})

function ApplicationsPage() {
  const { data: applicationsData, isLoading } = useQuery({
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
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b-2 border-[#111A11]/15">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EEFF2B] border-2 border-[#111A11] text-[11px] font-black uppercase tracking-wider text-[#111A11] mb-1.5 shadow-[2px_2px_0px_0px_#111A11]">
            <ListFilter className="w-3.5 h-3.5 text-[#4A9413]" />
            <span>Applications Repository</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111A11] font-serif-merriweather">
            All Tracked Applications
          </h1>
          <p className="text-xs sm:text-sm text-[#111A11]/70 font-semibold font-sans-arimo">
            View, search, filter, and edit all jobs across your active search
          </p>
        </div>

        <AddJobApplication />
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="py-24 text-center bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11]">
          <div className="w-10 h-10 border-4 border-[#111A11] border-t-[#4A9413] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm font-black uppercase tracking-wider text-[#111A11]">
            Loading Applications...
          </p>
        </div>
      ) : (
        <JobApplicationsTable applications={applications} />
      )}
    </div>
  )
}
