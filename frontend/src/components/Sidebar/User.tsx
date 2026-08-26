import { Link as RouterLink } from "@tanstack/react-router"
import { ChevronsUpDown, LogOut, Settings } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import useAuth from "@/hooks/useAuth"
import { getInitials } from "@/utils"

interface UserInfoProps {
  fullName?: string
  email?: string
}

function UserInfo({ fullName, email }: UserInfoProps) {
  const initial = getInitials(fullName || email || "User")

  return (
    <div className="flex items-center gap-2.5 w-full min-w-0 group-data-[collapsible=icon]:justify-center">
      <div className="size-8 bg-[#4A9413] text-[#EEFF2B] font-black !rounded-none border-2 border-[#111A11] shadow-[1px_1px_0px_0px_#EEFF2B] text-xs font-serif-merriweather flex items-center justify-center shrink-0">
        {initial}
      </div>
      <div className="flex flex-col items-start min-w-0 group-data-[collapsible=icon]:hidden">
        <p className="text-xs font-bold text-[#F9E5E5] truncate w-full">
          {fullName || "Propel User"}
        </p>
        <p className="text-[10px] text-[#F9E5E5]/60 truncate w-full font-mono">
          {email}
        </p>
      </div>
    </div>
  )
}

export function User({ user }: { user: any }) {
  const { logout } = useAuth()
  const { isMobile, setOpenMobile } = useSidebar()

  if (!user) return null

  const handleMenuClick = () => {
    if (isMobile) {
      setOpenMobile(false)
    }
  }
  const handleLogout = async () => {
    logout()
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem className="flex justify-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="w-full bg-[#182418] hover:bg-[#1f301f] border-2 border-[#2D452D] hover:border-[#4A9413] !rounded-none p-2 text-[#F9E5E5] transition-all group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!w-8 group-data-[collapsible=icon]:!h-8 group-data-[collapsible=icon]:!justify-center group-data-[collapsible=icon]:!mx-auto cursor-pointer"
              data-testid="user-menu"
            >
              <UserInfo fullName={user?.full_name} email={user?.email} />
              <ChevronsUpDown className="ml-auto size-4 text-[#EEFF2B] group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 !rounded-none bg-[#182418] border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11] text-[#F9E5E5]"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-2 font-normal border-b border-[#2D452D]">
              <UserInfo fullName={user?.full_name} email={user?.email} />
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-[#2D452D]" />
            <RouterLink to="/settings" onClick={handleMenuClick}>
              <DropdownMenuItem className="cursor-pointer hover:bg-[#EEFF2B] hover:text-[#111A11] focus:bg-[#EEFF2B] focus:text-[#111A11] font-bold text-xs uppercase tracking-wider py-2 !rounded-none">
                <Settings className="mr-2 size-4 text-[#4A9413]" />
                User Settings
              </DropdownMenuItem>
            </RouterLink>
            <DropdownMenuItem
              onClick={handleLogout}
              className="cursor-pointer hover:bg-red-600 hover:text-white focus:bg-red-600 focus:text-white font-bold text-xs uppercase tracking-wider py-2 !rounded-none"
            >
              <LogOut className="mr-2 size-4" />
              Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
