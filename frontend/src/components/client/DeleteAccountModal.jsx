import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Lock, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function DeleteAccountModal({
  open,
  loading = false,
  onClose,
  onDelete,
}) {
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setPassword("");
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleDelete = () => {
    if (!password.trim() || loading) return;

    onDelete?.(password);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={loading ? undefined : onClose}
            className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm"
          />

          {/* Modal */}

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[91] flex items-center justify-center p-4"
          >
            <div className="w-full max-w-lg rounded-3xl bg-white shadow-xl">
              {/* Header */}

              <div className="flex items-center justify-between border-b border-[#E9E5DD] p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-red-100 p-3">
                    <AlertTriangle size={22} className="text-red-600" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-[#14171A]">
                      Delete Account
                    </h2>

                    <p className="mt-1 text-sm text-[#8B877F]">
                      Confirm before continuing.
                    </p>
                  </div>
                </div>

                <button
                  disabled={loading}
                  onClick={onClose}
                  className="rounded-xl p-2 transition hover:bg-[#F6F4F0] disabled:opacity-50"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}

              <div className="space-y-6 p-6">
                <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                  <p className="text-sm leading-7 text-red-700">
                    Your account will be{" "}
                    <strong>deactivated</strong>. You won't be
                    able to sign in, and your profile will no longer be visible
                    on TaskSync.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#14171A]">
                    Confirm Password
                  </label>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B877F]"
                    />

                    <input
                      type="password"
                      value={password}
                      disabled={loading}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-[#E9E5DD]
                        bg-white
                        pl-11
                        pr-4
                        outline-none
                        transition
                        focus:border-red-400
                      "
                    />
                  </div>
                </div>
              </div>

              {/* Footer */}

              <div className="flex flex-col-reverse gap-3 border-t border-[#E9E5DD] p-6 sm:flex-row sm:justify-end">
                <button
                  disabled={loading}
                  onClick={onClose}
                  className="
                    rounded-xl
                    border
                    border-[#E9E5DD]
                    px-6
                    py-3
                    font-medium
                    transition
                    hover:bg-[#F6F4F0]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  Cancel
                </button>

                <button
                  disabled={!password.trim() || loading}
                  onClick={handleDelete}
                  className="
                    rounded-xl
                    bg-red-600
                    px-6
                    py-3
                    font-medium
                    text-white
                    transition
                    hover:bg-red-700
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  {loading ? "Deleting..." : "Delete Account"}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
