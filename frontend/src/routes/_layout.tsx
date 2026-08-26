import { createFileRoute, Outlet, redirect } from "@tanstack/react-router"

import AppSidebar from "@/components/Sidebar/AppSidebar"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import useAuth, { isLoggedIn } from "@/hooks/useAuth"

export const Route = createFileRoute("/_layout")({
  component: Layout,
  beforeLoad: async () => {
    if (!isLoggedIn()) {
      throw redirect({
        to: "/login",
      })
    }
  },
})

function Layout() {
  const { user: currentUser } = useAuth()

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-[#F9E5E5] text-[#111A11] min-h-screen flex flex-col font-sans-arimo">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b-2 border-[#111A11] bg-[#F9E5E5]/95 backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="text-[#111A11] hover:bg-[#EEFF2B] border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] p-1.5 cursor-pointer transition-all" />
            <div className="hidden sm:flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#111A11]">
              <span className="w-2 h-2 bg-[#4A9413] rotate-45" />
              <span>Propel Workspace</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#4A9413] animate-pulse" />
              <span className="text-[#111A11]">Live Pipeline Active</span>
            </div>
            <div className="px-3 py-1 bg-[#EEFF2B] text-[#111A11] font-black uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11]">
              {currentUser?.full_name ||
                currentUser?.email?.split("@")[0] ||
                "Candidate"}
            </div>
          </div>
        </header>

        {/* Main Content View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
