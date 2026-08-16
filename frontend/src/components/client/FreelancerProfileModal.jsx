import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star, BriefcaseBusiness } from "lucide-react";

import PortfolioCard from "./PortfolioCard";

export default function FreelancerProfileModal({
  open,
  freelancer,
  onClose,
  onAccept,
}) {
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

  return (
    <AnimatePresence>
      {open && freelancer && (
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
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[51] overflow-y-auto p-3 sm:p-4"
          >
            <div className="flex min-h-full items-center justify-center">
              <div className="w-full max-w-6xl rounded-2xl bg-white shadow-xl sm:rounded-3xl">
                {/* Header */}

                <div className="relative border-b border-[#E9E5DD] p-5 sm:p-7">
                  {/* Close */}

                  <button
                    onClick={onClose}
                    className="absolute right-5 top-5 rounded-xl p-2 transition hover:bg-[#F6F4F0]"
                  >
                    <X size={22} />
                  </button>

                  <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
                    {freelancer.avatar_url ? (
                      <img
                        src={freelancer.avatar_url}
                        alt={freelancer.name}
                        className="h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#14171A] text-xl font-bold text-white sm:h-20 sm:w-20 sm:text-2xl">
                        {freelancer.name
                          .split(" ")
                          .map((x) => x[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                    )}

                    <div className="text-center sm:flex-1 sm:text-left">
                      <h2 className="text-2xl font-bold text-[#14171A] sm:text-3xl">
                        {freelancer.name}
                      </h2>

                      <div className="mt-3 flex flex-wrap justify-center gap-2 text-sm text-[#8B877F] sm:justify-start">
                        <span className="flex items-center gap-1">
                          <Star
                            size={15}
                            className="fill-yellow-400 text-yellow-400"
                          />

                          {freelancer.rating_avg}
                        </span>

                        <span>({freelancer.rating_count} reviews)</span>

                        <span className="hidden sm:inline">•</span>

                        <span>
                          {freelancer.completed_jobs_count} Completed Jobs
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body */}

                <div className="max-h-[70vh] overflow-y-auto p-5 sm:p-7">
                  {/* About */}

                  <section>
                    <h3 className="text-lg font-semibold text-[#14171A] sm:text-xl">
                      About
                    </h3>

                    <p className="mt-3 leading-7 text-[#6E7378] sm:mt-4 sm:leading-8">
                      {freelancer.bio}
                    </p>
                  </section>

                  {/* Main Content */}

                  <div className="mt-8 grid gap-8 lg:grid-cols-3">
                    {/* Left */}

                    <div className="space-y-8 lg:col-span-1">
                      {/* Statistics */}

                      <section>
                        <h3 className="text-lg font-semibold text-[#14171A] sm:text-xl">
                          Statistics
                        </h3>

                        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-1">
                          <div className="rounded-2xl border border-[#E9E5DD] bg-[#F6F4F0] p-4 sm:p-5">
                            <div className="flex items-center gap-2">
                              <BriefcaseBusiness
                                size={18}
                                className="text-[#B5754A]"
                              />

                              <span className="text-sm font-medium text-[#8B877F]">
                                Completed
                              </span>
                            </div>

                            <p className="mt-3 text-2xl font-bold text-[#14171A] sm:text-3xl">
                              {freelancer.completed_jobs_count}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-[#E9E5DD] bg-[#F6F4F0] p-4 sm:p-5">
                            <div className="flex items-center gap-2">
                              <Star
                                size={18}
                                className="fill-yellow-400 text-yellow-400"
                              />

                              <span className="text-sm font-medium text-[#8B877F]">
                                Rating
                              </span>
                            </div>

                            <p className="mt-3 text-2xl font-bold text-[#14171A] sm:text-3xl">
                              {freelancer.rating_avg}
                            </p>

                            <p className="mt-1 text-xs text-[#8B877F] sm:text-sm">
                              {freelancer.rating_count} reviews
                            </p>
                          </div>
                        </div>
                      </section>

                      {/* Skills */}

                      <section>
                        <h3 className="text-lg font-semibold text-[#14171A] sm:text-xl">
                          Skills
                        </h3>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {freelancer.skills.map((skill) => (
                            <span
                              key={skill}
                              className="
                                rounded-full
                                border
                                border-[#E9E5DD]
                                bg-[#F6F4F0]
                                px-3
                                py-1.5
                                text-xs
                                font-medium
                                text-[#6E7378]
                                sm:px-4
                                sm:py-2
                                sm:text-sm
                              "
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </section>
                    </div>

                    {/* Right */}

                    <div className="lg:col-span-2">
                      <h3 className="text-lg font-semibold text-[#14171A] sm:text-xl">
                        Portfolio
                      </h3>

                      {freelancer.portfolio?.length ? (
                        <div className="mt-5 space-y-4 sm:space-y-5">
                          {freelancer.portfolio.map((item) => (
                            <PortfolioCard key={item.id} item={item} />
                          ))}
                        </div>
                      ) : (
                        <div className="mt-5 flex h-40 items-center justify-center rounded-2xl border border-dashed border-[#E9E5DD] sm:h-48">
                          <p className="text-[#8B877F]">
                            No portfolio items available.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer */}

                <div className="flex flex-col-reverse gap-3 border-t border-[#E9E5DD] p-5 sm:flex-row sm:justify-end sm:p-6">
                  <motion.button
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    onClick={onClose}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-[#E9E5DD]
                      px-6
                      py-3
                      font-medium
                      text-[#14171A]
                      transition
                      hover:bg-[#F6F4F0]
                      sm:w-auto
                    "
                  >
                    Close
                  </motion.button>

                  <motion.button
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    onClick={onAccept}
                    className="
                      w-full
                      rounded-xl
                      bg-[#14171A]
                      px-6
                      py-3
                      font-medium
                      text-white
                      transition
                      hover:bg-[#22262A]
                      sm:w-auto
                    "
                  >
                    Accept Bid
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
