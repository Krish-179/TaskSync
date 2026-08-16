import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import AuthButton from "../auth/AuthButton";
import { createJob, getCategories, updateJob } from "../../services/auth";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";

export default function JobModal({
  open,
  onClose,
  onSubmit,
  mode = "create",
  job = null,
}) {
  const [categories, setCategories] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();
        setCategories(response.data);
      } catch (error) {
        const { title, message } = getErrorMessage(error);
        showToast("error", title, message);
      }
    };

    fetchCategories();
  }, []);

  const emptyForm = {
    title: "",
    category: "",
    description: "",
    budgetMin: "",
    budgetMax: "",
    deadline: "",
  };

  const [form, setForm] = useState(emptyForm);
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;

    if (mode === "edit" && job) {
      setForm({
        title: job.title || "",
        category: job.category_id || "",
        description: job.description || "",
        budgetMin: job.budget_min || "",
        budgetMax: job.budget_max || "",
        deadline: job.deadline || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [open, mode, job]);
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);

    try {
      const data = {
        title: form.title,
        category: form.category,
        description: form.description,
        budget_min: form.budgetMin,
        budget_max: form.budgetMax,
        deadline: form.deadline,
      };
      if (mode === "create") {
        await createJob(data);
        showToast(
          "success",
          "Job posted",
          "Your job has been published successfully.",
        );
      } else {
        await updateJob(job.id, data);
        showToast(
          "success",
          "Job updated",
          "Your changes have been saved successfully.",
        );
      }
      onSubmit?.();
      onClose();
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setSubmitting(false);
    }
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
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal */}

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 overflow-y-auto p-4"
          >
            <div className="flex min-h-full items-start justify-center py-8 sm:items-center">
              <div className="w-full max-w-2xl rounded-3xl bg-white shadow-xl">
                {/* Header */}

                <div className="flex items-center justify-between border-b border-[#E9E5DD] p-6">
                  <div>
                    <h2 className="text-2xl font-bold text-[#14171A]">
                      {mode === "create" ? "Post New Job" : "Edit Job"}
                    </h2>

                    <p className="mt-1 text-sm text-[#8B877F]">
                      {mode === "create"
                        ? "Fill in the details below."
                        : "Update your job details."}
                    </p>
                  </div>

                  <button
                    onClick={onClose}
                    className="rounded-xl p-2 transition hover:bg-[#F6F4F0]"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 p-6">
                  {/* Title */}

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Title <span className="text-red-500">*</span>
                    </label>

                    <input
                      name="title"
                      value={form.title}
                      onChange={handleChange}
                      placeholder="React Dashboard Development"
                      className="w-full rounded-xl border border-[#E9E5DD] px-4 py-3 outline-none focus:border-[#B5754A]"
                    />
                  </div>

                  {/* Category */}

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Category <span className="text-red-500">*</span>
                    </label>

                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#E9E5DD] px-4 py-3 outline-none focus:border-[#B5754A]"
                    >
                      <option value="">Select Category</option>

                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Description */}

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Description <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      rows={5}
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Describe your project..."
                      className="w-full resize-none rounded-xl border border-[#E9E5DD] px-4 py-3 outline-none focus:border-[#B5754A]"
                    />
                  </div>

                  {/* Budget */}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Minimum Budget <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="number"
                        name="budgetMin"
                        value={form.budgetMin}
                        onChange={handleChange}
                        placeholder="5000"
                        className="w-full rounded-xl border border-[#E9E5DD] px-4 py-3 outline-none focus:border-[#B5754A]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Maximum Budget <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="number"
                        name="budgetMax"
                        value={form.budgetMax}
                        onChange={handleChange}
                        placeholder="10000"
                        className="w-full rounded-xl border border-[#E9E5DD] px-4 py-3 outline-none focus:border-[#B5754A]"
                      />
                    </div>
                  </div>

                  {/* Deadline */}

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Deadline
                    </label>

                    <input
                      type="date"
                      name="deadline"
                      value={form.deadline}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#E9E5DD] px-4 py-3 outline-none focus:border-[#B5754A]"
                    />
                  </div>

                  {/* Buttons */}

                  <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-xl border border-[#E9E5DD] px-6 py-3 font-medium transition hover:bg-[#F6F4F0]"
                    >
                      Cancel
                    </button>

                    <div className="sm:w-44">
                      <AuthButton>
                        {submitting
                          ? "Saving..."
                          : mode === "create"
                            ? "Post Job"
                            : "Save Changes"}
                      </AuthButton>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
