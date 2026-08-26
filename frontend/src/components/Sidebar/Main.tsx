import { Link as RouterLink, useRouterState } from "@tanstack/react-router"
import type { LucideIcon } from "lucide-react"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

export type Item = {
  icon: LucideIcon
  title: string
  path: string
}

interface MainProps {
  items: Item[]
}

export function Main({ items }: MainProps) {
  const { isMobile, setOpenMobile } = useSidebar()
  const router = useRouterState()
  const currentPath = router.location.pathname

  const handleMenuClick = () => {
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  return (
    <SidebarGroup className="p-0">
      <SidebarGroupContent>
        <SidebarMenu className="space-y-1.5 group-data-[collapsible=icon]:space-y-2">
          {items.map((item) => {
            const isActive = currentPath === item.path

            return (
              <SidebarMenuItem key={item.title} className="flex justify-center">
                <SidebarMenuButton
                  tooltip={item.title}
                  isActive={isActive}
                  asChild
                  className={`w-full flex items-center gap-3 px-3 py-2.5 !rounded-none font-bold text-xs uppercase tracking-wider transition-all border-2 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!w-8 group-data-[collapsible=icon]:!h-8 group-data-[collapsible=icon]:!justify-center group-data-[collapsible=icon]:!mx-auto ${
                    isActive
                      ? "bg-[#EEFF2B] text-[#111A11] border-[#111A11] shadow-[3px_3px_0px_0px_#4A9413] hover:bg-[#EEFF2B] hover:text-[#111A11]"
                      : "bg-[#182418] text-[#F9E5E5]/80 border-transparent hover:border-[#4A9413] hover:text-white hover:bg-[#1f301f]"
                  }`}
                >
                  <RouterLink
                    to={item.path}
                    onClick={handleMenuClick}
                    className="flex items-center gap-3 w-full group-data-[collapsible=icon]:!gap-0 group-data-[collapsible=icon]:!justify-center group-data-[collapsible=icon]:!p-0"
                  >
                    <item.icon
                      className={`size-4 shrink-0 aspect-square ${
                        isActive ? "text-[#111A11]" : "text-[#4A9413]"
                      }`}
                    />
                    <span className="truncate group-data-[collapsible=icon]:hidden">
                      {item.title}
                    </span>
                  </RouterLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
