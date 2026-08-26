import { AlertTriangle } from "lucide-react"
import DeleteConfirmation from "./DeleteConfirmation"

const DeleteAccount = () => {
  return (
    <div className="p-6 sm:p-8 bg-white border-2 border-red-600 shadow-[6px_6px_0px_0px_#111A11] max-w-xl font-sans-arimo">
      <div className="flex items-center gap-2.5 pb-4 mb-4 border-b-2 border-red-600 text-red-600">
        <AlertTriangle className="w-5 h-5" />
        <h3 className="text-lg font-black font-serif-merriweather">
          Danger Zone — Delete Account
        </h3>
      </div>
      <p className="text-xs sm:text-sm text-[#111A11]/80 font-medium leading-relaxed mb-6">
        Permanently delete your account and all associated job applications,
        interview notes, and compensation records. This action is irreversible.
      </p>
      <DeleteConfirmation />
    </div>
  )
}

export default DeleteAccount
