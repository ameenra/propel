import { createFileRoute } from "@tanstack/react-router"
import { Lock, ShieldAlert, User, UserCog } from "lucide-react"
import { useState } from "react"

import ChangePassword from "@/components/UserSettings/ChangePassword"
import DeleteAccount from "@/components/UserSettings/DeleteAccount"
import UserInformation from "@/components/UserSettings/UserInformation"
import useAuth from "@/hooks/useAuth"

export const Route = createFileRoute("/_layout/settings")({
  component: UserSettings,
  head: () => ({
    meta: [
      {
        title: "User Settings — Propel",
      },
    ],
  }),
})

type SettingsTab = "profile" | "password" | "danger"

function UserSettings() {
  const { user: currentUser } = useAuth()
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile")

  if (!currentUser) {
    return null
  }

  const tabs = [
    {
      id: "profile" as SettingsTab,
      label: "My Profile",
      icon: User,
    },
    {
      id: "password" as SettingsTab,
      label: "Security & Password",
      icon: Lock,
    },
    {
      id: "danger" as SettingsTab,
      label: "Danger Zone",
      icon: ShieldAlert,
    },
  ]

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="pb-4 border-b-2 border-[#111A11]/15">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EEFF2B] border-2 border-[#111A11] text-[11px] font-black uppercase tracking-wider text-[#111A11] mb-1.5 shadow-[2px_2px_0px_0px_#111A11]">
          <UserCog className="w-3.5 h-3.5 text-[#4A9413]" />
          <span>Account Preferences</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#111A11] font-serif-merriweather">
          User Settings
        </h1>
        <p className="text-xs sm:text-sm text-[#111A11]/70 font-semibold font-sans-arimo">
          Manage your account profile, credentials, and security preferences
        </p>
      </div>

      {/* Tabs Switcher */}
      <div className="inline-flex flex-wrap items-center p-1 bg-white border-2 border-[#111A11] shadow-[4px_4px_0px_0px_#111A11]">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                isActive
                  ? "bg-[#111A11] text-[#EEFF2B]"
                  : "text-[#111A11]/70 hover:text-[#111A11]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="pt-2">
        {activeTab === "profile" && <UserInformation />}
        {activeTab === "password" && <ChangePassword />}
        {activeTab === "danger" && <DeleteAccount />}
      </div>
    </div>
  )
}
