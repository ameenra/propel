import { useQuery } from "@tanstack/react-query"
import { createFileRoute, redirect } from "@tanstack/react-router"
import {
  CheckCircle2,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  UserCheck,
  Users as UsersIcon,
} from "lucide-react"
import { useMemo, useState } from "react"

import { type UserPublic, UsersService } from "@/client"
import AddUser from "@/components/Admin/AddUser"
import { UserActionsMenu } from "@/components/Admin/UserActionsMenu"
import useAuth from "@/hooks/useAuth"

export const Route = createFileRoute("/_layout/admin")({
  component: AdminPage,
  beforeLoad: async () => {
    const { data: user } = await UsersService.readUserMe()
    if (!user.is_superuser) {
      throw redirect({
        to: "/dashboard",
      })
    }
  },
  head: () => ({
    meta: [
      {
        title: "Admin Console — Propel",
      },
    ],
  }),
})

function AdminPage() {
  const { user: currentUser } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState<"all" | "superuser" | "regular">(
    "all",
  )

  const {
    data: usersData,
    isLoading,
    isRefetching,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () =>
      (
        await UsersService.readUsers({
          query: { skip: 0, limit: 100 },
        })
      ).data,
  })

  const users = usersData?.data || []

  // Stats calculation
  const totalUsers = users.length
  const superuserCount = users.filter((u) => u.is_superuser).length
  const activeCount = users.filter((u) => u.is_active).length

  // Filtered users list
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch =
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.full_name?.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesRole =
        roleFilter === "all" ||
        (roleFilter === "superuser" && u.is_superuser) ||
        (roleFilter === "regular" && !u.is_superuser)

      return matchesSearch && matchesRole
    })
  }, [users, searchTerm, roleFilter])

  return (
    <div className="space-y-6 max-w-7xl font-sans-arimo">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-[#111A11]/15">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EEFF2B] border-2 border-[#111A11] text-[11px] font-black uppercase tracking-wider text-[#111A11] mb-1.5 shadow-[2px_2px_0px_0px_#111A11]">
            <Shield className="w-3.5 h-3.5 text-[#4A9413]" />
            <span>Platform Administration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111A11] font-serif-merriweather">
            User & Access Management
          </h1>
          <p className="text-xs sm:text-sm text-[#111A11]/70 font-semibold">
            Manage provisioned candidate workspaces, admin privileges, and
            account statuses
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isRefetching}
            className="p-2.5 bg-white hover:bg-[#EEFF2B] text-[#111A11] border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            title="Refresh Users"
          >
            <RefreshCw
              className={`w-4 h-4 text-[#4A9413] ${
                isRefetching ? "animate-spin" : ""
              }`}
            />
          </button>
          <AddUser />
        </div>
      </div>

      {/* Stats Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#111A11]/70">
              Total Accounts
            </span>
            <UsersIcon className="w-4 h-4 text-[#4A9413]" />
          </div>
          <div className="text-2xl font-black text-[#111A11] font-serif-merriweather">
            {totalUsers}
          </div>
          <span className="text-[11px] text-[#111A11]/60 font-semibold">
            Registered platform workspaces
          </span>
        </div>

        <div className="p-4 bg-white border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#111A11]/70">
              Active Sessions
            </span>
            <UserCheck className="w-4 h-4 text-[#4A9413]" />
          </div>
          <div className="text-2xl font-black text-[#4A9413] font-serif-merriweather">
            {activeCount}
          </div>
          <span className="text-[11px] text-[#111A11]/60 font-semibold">
            Enabled candidate logins
          </span>
        </div>

        <div className="p-4 bg-[#111A11] border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#4A9413] text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#EEFF2B]">
              Superusers
            </span>
            <ShieldAlert className="w-4 h-4 text-[#EEFF2B]" />
          </div>
          <div className="text-2xl font-black text-[#EEFF2B] font-serif-merriweather">
            {superuserCount}
          </div>
          <span className="text-[11px] text-white/70 font-semibold">
            Full root administrative access
          </span>
        </div>
      </div>

      {/* User Directory Filter & Table */}
      <div className="bg-white border-2 border-[#111A11] shadow-[6px_6px_0px_0px_#111A11] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#4A9413] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F9E5E5]/40 border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] text-xs font-bold text-[#111A11] focus:outline-none focus:bg-white"
            />
          </div>

          {/* Role Filter Buttons */}
          <div className="inline-flex items-center p-1 bg-[#F9E5E5] border border-[#111A11]">
            <button
              type="button"
              onClick={() => setRoleFilter("all")}
              className={`px-3 py-1 text-[11px] font-black uppercase tracking-wider cursor-pointer transition-all ${
                roleFilter === "all"
                  ? "bg-[#111A11] text-[#EEFF2B]"
                  : "text-[#111A11]/70 hover:text-[#111A11]"
              }`}
            >
              All ({totalUsers})
            </button>
            <button
              type="button"
              onClick={() => setRoleFilter("superuser")}
              className={`px-3 py-1 text-[11px] font-black uppercase tracking-wider cursor-pointer transition-all ${
                roleFilter === "superuser"
                  ? "bg-[#111A11] text-[#EEFF2B]"
                  : "text-[#111A11]/70 hover:text-[#111A11]"
              }`}
            >
              Superusers ({superuserCount})
            </button>
            <button
              type="button"
              onClick={() => setRoleFilter("regular")}
              className={`px-3 py-1 text-[11px] font-black uppercase tracking-wider cursor-pointer transition-all ${
                roleFilter === "regular"
                  ? "bg-[#111A11] text-[#EEFF2B]"
                  : "text-[#111A11]/70 hover:text-[#111A11]"
              }`}
            >
              Candidates ({totalUsers - superuserCount})
            </button>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto border-2 border-[#111A11]">
          <table className="w-full text-left text-xs text-[#111A11]">
            <thead className="bg-[#111A11] text-white uppercase text-[10px] tracking-wider font-black">
              <tr>
                <th className="p-3.5">User</th>
                <th className="p-3.5">Email Address</th>
                <th className="p-3.5">Role</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#111A11]/10 bg-white">
              {isLoading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-8 text-center text-sm font-bold text-[#111A11]/60"
                  >
                    Loading platform users...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-8 text-center text-sm font-bold text-[#111A11]/60"
                  >
                    No matching users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user: UserPublic) => {
                  const isCurrent = currentUser?.id === user.id
                  const initial = (user.full_name || user.email)
                    .charAt(0)
                    .toUpperCase()

                  return (
                    <tr
                      key={user.id}
                      className="hover:bg-[#F9E5E5]/40 transition-colors"
                    >
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#4A9413] border border-[#111A11] text-[#EEFF2B] font-black text-xs font-serif-merriweather flex items-center justify-center shrink-0">
                            {initial}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-black text-sm text-[#111A11]">
                                {user.full_name || "Anonymous Candidate"}
                              </span>
                              {isCurrent && (
                                <span className="px-1.5 py-0.2 bg-[#EEFF2B] text-[#111A11] border border-[#111A11] text-[10px] font-black uppercase tracking-wider">
                                  You
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <span className="font-mono text-xs font-bold text-[#111A11]/80">
                          {user.email}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider border ${
                            user.is_superuser
                              ? "bg-[#111A11] text-[#EEFF2B] border-[#111A11] shadow-[2px_2px_0px_0px_#4A9413]"
                              : "bg-white text-[#111A11] border-[#111A11]"
                          }`}
                        >
                          {user.is_superuser ? (
                            <>
                              <Shield className="w-3 h-3 text-[#EEFF2B]" />
                              <span>Superuser</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-3 h-3 text-[#4A9413]" />
                              <span>Candidate</span>
                            </>
                          )}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rotate-45 border border-[#111A11] ${
                              user.is_active ? "bg-[#4A9413]" : "bg-red-400"
                            }`}
                          />
                          <span
                            className={`text-xs font-bold ${
                              user.is_active
                                ? "text-[#111A11]"
                                : "text-[#111A11]/50"
                            }`}
                          >
                            {user.is_active ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </td>

                      <td className="p-3.5 text-right">
                        <div className="flex justify-end">
                          <UserActionsMenu user={user} />
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
