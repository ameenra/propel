import { Kanban, ListFilter, Settings, ShieldAlert } from "lucide-react"

import { Logo } from "@/components/Common/Logo"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import useAuth from "@/hooks/useAuth"
import { type Item, Main } from "./Main"
import { User } from "./User"

const baseItems: Item[] = [
  { icon: Kanban, title: "Pipeline Board", path: "/dashboard" },
  { icon: ListFilter, title: "All Applications", path: "/applications" },
  { icon: Settings, title: "Settings", path: "/settings" },
]

export function AppSidebar() {
  const { user: currentUser } = useAuth()

  const items = currentUser?.is_superuser
    ? [
        ...baseItems.slice(0, 2),
        { icon: ShieldAlert, title: "Admin Console", path: "/admin" },
        baseItems[2],
      ]
    : baseItems

  return (
    <Sidebar
      collapsible="icon"
      className="border-r-2 border-[#111A11] bg-[#111A11] text-[#F9E5E5]"
    >
      <SidebarHeader className="px-4 py-4 group-data-[collapsible=icon]:!px-0 group-data-[collapsible=icon]:!py-3 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center border-b border-[#2D452D] bg-[#111A11]">
        <Logo variant="responsive" theme="dark" />
      </SidebarHeader>
      <SidebarContent className="p-2 group-data-[collapsible=icon]:!px-1 bg-[#111A11]">
        <Main items={items} />
      </SidebarContent>
      <SidebarFooter className="p-2 group-data-[collapsible=icon]:!px-1 border-t border-[#2D452D] bg-[#111A11]">
        <User user={currentUser} />
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar
