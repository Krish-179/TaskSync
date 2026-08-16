import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  BriefcaseBusiness,
  FileText,
  Link2,
  Upload,
  Image,
  Video,
  Archive,
  File,
} from "lucide-react";

export default function AddPortfolioModal({
  open,
  onClose,
  loading,
  onSubmit,
  project = null,
}) {
  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [files, setFiles] = useState([]);

  const [projectUrl, setProjectUrl] = useState("");

  const [deletedFileIds, setDeletedFileIds] = useState([]);

  const getFileIcon = (name = "") => {
    const ext = name.split(".").pop()?.toLowerCase();

    if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext))
      return <Image size={18} />;

    if (["mp4", "mov", "avi", "webm"].includes(ext)) return <Video size={18} />;

    if (["zip", "rar", "7z"].includes(ext)) return <Archive size={18} />;

    if (["pdf", "doc", "docx", "txt"].includes(ext))
      return <FileText size={18} />;

    return <File size={18} />;
  };
  const getFileName = (file) =>
    file.name || file.original_filename || "Untitled file";

  useEffect(() => {
    if (!open) {
      setTitle("");
      setDescription("");
      setProjectUrl("");
      setFiles([]);
      return;
    }

    if (project) {
      setTitle(project.title);
      setDescription(project.description);
      setProjectUrl(project.project_url);
      setFiles(project.files || []);
    } else {
      setTitle("");
      setDescription("");
      setProjectUrl("");
      setFiles([]);
    }
  }, [open, project]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="
              fixed
              inset-0
              z-[90]
              bg-black/40
              backdrop-blur-sm
            "
          />

          {/* Modal */}

          <div
            className="
              fixed
              inset-0
              z-[91]
              flex
              items-center
              justify-center
              p-4
            "
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.96,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
                y: 20,
              }}
              transition={{
                duration: 0.2,
              }}
              className="
                flex
                w-full
                max-w-2xl
                flex-col
                overflow-hidden
                rounded-3xl
                bg-white
                shadow-2xl
              "
            >
              {/* Header */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  border-[#E9E5DD]
                  p-6
                "
              >
                <div>
                  <h2 className="text-2xl font-semibold text-[#14171A]">
                    {project
                      ? "Edit Portfolio Project"
                      : "Add Portfolio Project"}
                  </h2>

                  <p className="mt-1 text-sm text-[#8B877F]">
                    {project
                      ? "Update your portfolio project."
                      : "Showcase a project to attract more clients."}
                  </p>
                </div>

                <button
                  onClick={onClose}
                  disabled={loading}
                  className="
                    rounded-xl
                    p-2
                    transition
                    hover:bg-[#F6F4F0]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}

              <div
                className="
                  max-h-[65vh]
                  space-y-6
                  overflow-y-auto
                  p-6
                "
              >
                {/* Project Title */}

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#14171A]">
                    <BriefcaseBusiness size={16} className="text-[#B5754A]" />
                    Project Title
                  </label>

                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. React Admin Dashboard"
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-[#E9E5DD]
                      bg-[#FCFBF9]
                      px-4
                      py-3
                      outline-none
                      transition
                      focus:border-[#B5754A]
                      focus:bg-white
                    "
                  />
                </div>

                {/* Description */}

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#14171A]">
                    <FileText size={16} className="text-[#B5754A]" />
                    Description
                  </label>

                  <textarea
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Briefly describe the project, technologies used, and what you accomplished..."
                    className="
                      w-full
                      resize-none
                      rounded-2xl
                      border
                      border-[#E9E5DD]
                      bg-[#FCFBF9]
                      p-4
                      leading-6
                      outline-none
                      transition
                      focus:border-[#B5754A]
                      focus:bg-white
                    "
                  />
                </div>

                {/* Project URL */}

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#14171A]">
                    <Link2 size={16} className="text-[#B5754A]" />
                    Project URL
                  </label>

                  <input
                    type="url"
                    value={projectUrl}
                    onChange={(e) => setProjectUrl(e.target.value)}
                    placeholder="https://github.com/username/project"
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-[#E9E5DD]
                      bg-[#FCFBF9]
                      px-4
                      py-3
                      outline-none
                      transition
                      focus:border-[#B5754A]
                      focus:bg-white
                    "
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#14171A]">
                    <Upload size={16} className="text-[#B5754A]" />
                    Portfolio Files
                  </label>

                  <label
                    className="
                      flex
                      cursor-pointer
                      items-center
                      justify-center
                      rounded-2xl
                      border-2
                      border-dashed
                      border-[#D8D3CB]
                      bg-[#FCFBF9]
                      px-6
                      py-8
                      text-center
                      transition
                      hover:border-[#B5754A]
                      hover:bg-white
                    "
                  >
                    <div>
                      <Upload
                        size={24}
                        className="mx-auto mb-3 text-[#B5754A]"
                      />

                      <p className="font-medium text-[#14171A]">
                        Click to upload files
                      </p>

                      <p className="mt-1 text-sm text-[#8B877F]">
                        Images, PDFs, ZIPs, Videos...
                      </p>
                    </div>

                    <input
                      type="file"
                      multiple
                      hidden
                      onChange={(e) => {
                        const selected = Array.from(e.target.files);

                        setFiles((prev) => [...prev, ...selected]);
                      }}
                    />
                  </label>

                  {files.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {files.map((file, index) => (
                        <div
                          key={index}
                          className="
                            flex
                            items-center
                            justify-between
                            rounded-xl
                            border
                            border-[#E9E5DD]
                            bg-[#FCFBF9]
                            px-4
                            py-3
                          "
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {getFileIcon(getFileName(file))}

                            <span className="truncate text-sm text-[#14171A]">
                              {getFileName(file)}
                            </span>
                          </div>

                          <button
                            onClick={() => {
                              const removed = files[index];

                              if (removed.id) {
                                setDeletedFileIds((prev) => [
                                  ...prev,
                                  removed.id,
                                ]);
                              }

                              setFiles((prev) =>
                                prev.filter((_, i) => i !== index),
                              );
                            }}
                            className="
                              rounded-lg
                              p-1.5
                              text-red-500
                              transition
                              hover:bg-red-50
                            "
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {/* Footer */}

              <div
                className="
                  flex
                  flex-col-reverse
                  gap-3
                  border-t
                  border-[#E9E5DD]
                  p-6
                  sm:flex-row
                  sm:justify-end
                "
              >
                <button
                  onClick={onClose}
                  disabled={loading}
                  className="
                    rounded-xl
                    border
                    border-[#E9E5DD]
                    px-5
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
                  disabled={loading}
                  onClick={() => {
                    if (!title.trim()) return;

                    onSubmit({
                      id: project?.id,
                      title: title.trim(),
                      description: description.trim(),
                      projectUrl: projectUrl.trim(),
                      files: files,
                      deletedFileIds: deletedFileIds,
                    });
                  }}
                  className="
                    rounded-xl
                    bg-[#14171A]
                    px-5
                    py-3
                    font-medium
                    text-white
                    transition
                    hover:bg-[#25292D]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  {loading
                    ? project
                      ? "Saving..."
                      : "Adding..."
                    : project
                      ? "Save Changes"
                      : "Add Project"}
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
