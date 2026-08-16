import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  FileText,
  Image,
  Video,
  Archive,
  File,
} from "lucide-react";

export default function PortfolioCard({ portfolio, onAdd, onEdit, onDelete }) {
  const getFileIcon = (name = "") => {
    const ext = name.split(".").pop()?.toLowerCase();

    if (["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext)) {
      return <Image size={16} />;
    }

    if (["mp4", "mov", "avi", "webm"].includes(ext)) {
      return <Video size={16} />;
    }

    if (["pdf", "doc", "docx", "txt"].includes(ext)) {
      return <FileText size={16} />;
    }

    if (["zip", "rar", "7z"].includes(ext)) {
      return <Archive size={16} />;
    }

    return <File size={16} />;
  };
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-6
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-[#14171A]">Portfolio</h2>

          <p className="mt-2 text-sm text-[#8B877F]">
            Showcase projects you've completed for clients.
          </p>
        </div>

        <button
          onClick={onAdd}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-[#14171A]
            px-4
            py-2.5
            text-sm
            font-medium
            text-white
            transition
            hover:bg-[#25292D]
            transition-all
  duration-200
  hover:-translate-y-0.5
  hover:shadow-lg
  active:translate-y-0
  active:shadow-md
  
          "
        >
          <Plus size={17} />
          Add Project
        </button>
      </div>

      {/* Portfolio */}

      {portfolio.length > 0 ? (
        <div className="mt-8 space-y-4">
          {portfolio.map((project) => (
            <div
              key={project.id}
              className="
                rounded-2xl
                border
                border-[#E9E5DD]
                bg-[#FCFBF9]
                p-5
              "
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <BriefcaseBusiness size={18} className="text-[#B5754A]" />

                    <h3 className="truncate text-lg font-semibold text-[#14171A]">
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-[#6E7378]">
                    {project.description}
                  </p>

                  {project.project_url && (
                    <a
                      href={project.project_url}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        mt-4
                        inline-flex
                        items-center
                        gap-2
                        text-sm
                        font-medium
                        text-[#B5754A]
                        transition
                        hover:underline
                      "
                    >
                      <ExternalLink size={16} />
                      Visit Project
                    </a>
                  )}
                  {project.files?.length > 0 && (
                    <div className="mt-5">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#8B877F]">
                        Attachments
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.files.slice(0, 3).map((file) => (
                          <a
                            key={file.id}
                            href={file.url}
                            target="_blank"
                            rel="noreferrer"
                            className="
                              inline-flex
                              max-w-[220px]
                              cursor-pointer
                              items-center
                              gap-2
                              rounded-xl
                              border
                              border-[#E9E5DD]
                              bg-white
                              px-3
                              py-2
                              text-sm
                              text-[#14171A]
                              transition-all
                              duration-200
                              hover:-translate-y-0.5
                              hover:border-[#B5754A]
                              hover:text-[#B5754A]
                              hover:shadow-sm
                            "
                          >
                            {getFileIcon(file.original_filename)}

                            <span className="truncate">{file.original_filename}</span>
                          </a>
                        ))}

                        {project.files.length > 3 && (
                          <button
                            className="
                              inline-flex
                              cursor-pointer
                              items-center
                              rounded-xl
                              border
                              border-dashed
                              border-[#D8D3CB]
                              bg-[#F6F4F0]
                              px-3
                              py-2
                              text-sm
                              font-medium
                              text-[#6E7378]
                              transition-all
                              duration-200
                              hover:border-[#B5754A]
                              hover:text-[#B5754A]
                            "
                            onClick={() => {
                              // Open attachment modal
                            }}
                          >
                            +{project.files.length - 3} more
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(project)}
                    className="
                      rounded-xl
                      p-2.5
                      text-[#6E7378]
                      transition
                      hover:bg-[#F6F4F0]
                      hover:text-[#14171A]
                    "
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => onDelete(project.id)}
                    className="
                      rounded-xl
                      p-2.5
                      text-red-500
                      transition
                      hover:bg-red-50
                    "
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="
            mt-8
            rounded-2xl
            border
            border-dashed
            border-[#D8D3CB]
            bg-[#FCFBF9]
            py-14
            text-center
          "
        >
          <BriefcaseBusiness size={30} className="mx-auto text-[#B5754A]" />

          <h3 className="mt-4 text-lg font-semibold text-[#14171A]">
            No Portfolio Projects
          </h3>

          <p className="mt-2 text-sm text-[#8B877F]">
            Add projects to showcase your work and build trust with clients.
          </p>

          <button
            onClick={onAdd}
            className="
              mt-6
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-[#14171A]
              px-5
              py-3
              font-medium
              text-white
              transition
              hover:bg-[#25292D]
            "
          >
            <Plus size={18} />
            Add Your First Project
          </button>
        </div>
      )}
    </motion.section>
  );
}
