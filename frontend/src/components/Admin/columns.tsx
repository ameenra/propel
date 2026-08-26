import type { ColumnDef } from "@tanstack/react-table"
import { Shield, User } from "lucide-react"

import type { UserPublic } from "@/client"
import { UserActionsMenu } from "./UserActionsMenu"

export type UserTableData = UserPublic & {
  isCurrentUser: boolean
}

export const columns: ColumnDef<UserTableData>[] = [
  {
    accessorKey: "full_name",
    header: "Full Name",
    cell: ({ row }) => {
      const fullName = row.original.full_name
      const initial = (fullName || row.original.email).charAt(0).toUpperCase()
      return (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#4A9413] border border-[#111A11] text-[#EEFF2B] font-black text-xs font-serif-merriweather flex items-center justify-center shrink-0">
            {initial}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-sm text-[#111A11]">
                {fullName || "Anonymous User"}
              </span>
              {row.original.isCurrentUser && (
                <span className="px-1.5 py-0.2 bg-[#EEFF2B] text-[#111A11] border border-[#111A11] text-[10px] font-black uppercase tracking-wider">
                  You
                </span>
              )}
            </div>
            <span className="text-[11px] text-[#111A11]/60 font-mono sm:hidden block">
              {row.original.email}
            </span>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: "email",
    header: "Email Address",
    cell: ({ row }) => (
      <span className="font-mono text-xs font-bold text-[#111A11]/80">
        {row.original.email}
      </span>
    ),
  },
  {
    accessorKey: "is_superuser",
    header: "Role",
    cell: ({ row }) => (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider border ${
          row.original.is_superuser
            ? "bg-[#111A11] text-[#EEFF2B] border-[#111A11] shadow-[2px_2px_0px_0px_#4A9413]"
            : "bg-white text-[#111A11] border-[#111A11]"
        }`}
      >
        {row.original.is_superuser ? (
          <>
            <Shield className="w-3 h-3 text-[#EEFF2B]" />
            <span>Superuser</span>
          </>
        ) : (
          <>
            <User className="w-3 h-3 text-[#4A9413]" />
            <span>Candidate</span>
          </>
        )}
      </span>
    ),
  },
  {
    accessorKey: "is_active",
    header: "Status",
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <span
          className={`w-2 h-2 rotate-45 border border-[#111A11] ${
            row.original.is_active ? "bg-[#4A9413]" : "bg-red-400"
          }`}
        />
        <span
          className={`text-xs font-bold ${
            row.original.is_active ? "text-[#111A11]" : "text-[#111A11]/50"
          }`}
        >
          {row.original.is_active ? "Active" : "Inactive"}
        </span>
      </div>
    ),
  },
  {
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => (
      <div className="flex justify-end">
        <UserActionsMenu user={row.original} />
      </div>
    ),
  },
]
