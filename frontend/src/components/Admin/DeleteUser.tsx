import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AlertTriangle, Trash2, X } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"

import { UsersService } from "@/client"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

interface DeleteUserProps {
  id: string
  onSuccess: () => void
}

const DeleteUser = ({ id, onSuccess }: DeleteUserProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()
  const { handleSubmit } = useForm()

  const deleteUser = async (userId: string) => {
    await UsersService.deleteUser({ path: { user_id: userId } })
  }

  const mutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      showSuccessToast("The user was deleted successfully")
      setIsOpen(false)
      onSuccess()
    },
    onError: handleError.bind(showErrorToast),
    onSettled: () => {
      queryClient.invalidateQueries()
    },
  })

  const onSubmit = async () => {
    mutation.mutate(id)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 text-left cursor-pointer transition-colors"
      >
        <Trash2 className="w-3.5 h-3.5 text-red-600" />
        <span>Delete User</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A11]/85 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white border-2 border-[#111A11] shadow-[8px_8px_0px_0px_#111A11] p-6 relative font-sans-arimo">
            <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#111A11]">
              <div className="flex items-center gap-2 text-red-600 font-black uppercase tracking-wider text-xs">
                <AlertTriangle className="w-4 h-4" />
                <span>Delete Confirmation</span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 bg-[#F9E5E5] text-[#111A11] hover:bg-[#EEFF2B] border border-[#111A11] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <p className="text-xs sm:text-sm text-[#111A11]/85 font-medium leading-relaxed">
                All data, pipelines, and records associated with this user will
                be{" "}
                <strong className="text-red-600 font-black">
                  permanently removed.
                </strong>{" "}
                This operation cannot be reversed.
              </p>

              <div className="pt-4 flex items-center justify-end gap-3 border-t-2 border-[#111A11]/15">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  disabled={mutation.isPending}
                  className="px-4 py-2 bg-[#F9E5E5] text-[#111A11] font-bold text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] hover:bg-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider border-2 border-[#111A11] shadow-[2px_2px_0px_0px_#111A11] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>
                    {mutation.isPending ? "Deleting..." : "Confirm Delete"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default DeleteUser
