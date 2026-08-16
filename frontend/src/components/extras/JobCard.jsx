import { Link } from "react-router-dom";
import {
  IndianRupee,
  CalendarDays,
  Clock3,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

export default function JobCard({ job, publicView = false }) {
  return (
    <article
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-5
        sm:p-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      {/* Header */}

      <div className="flex flex-col gap-4 sm:gap-5">
        {/* Category + Posted (Mobile) */}

        <div className="flex items-center justify-between lg:hidden">
          <span
            className="
        inline-flex
        rounded-full
        bg-[#F6F4F0]
        px-3
        py-1
        text-xs
        font-medium
        text-[#B5754A]
      "
          >
            {job.category}
          </span>

          <span
            className="
        inline-flex
        items-center
        gap-1
        rounded-full
        border
        border-[#E9E5DD]
        bg-[#FCFBF9]
        px-3
        py-1
        text-xs
        font-medium
        text-[#6E7378]
      "
          >
            <CalendarDays size={13} className="text-[#B5754A]" />
            {job.posted}
          </span>
        </div>

        {/* Title + Posted (Desktop) */}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            {/* Category (Desktop) */}

            <span
              className="
          hidden
          lg:inline-flex
          rounded-full
          bg-[#F6F4F0]
          px-3
          py-1
          text-xs
          font-medium
          text-[#B5754A]
        "
            >
              {job.category}
            </span>

            <h2 className="mt-3 text-xl font-semibold text-[#14171A] sm:text-2xl">
              {job.title}
            </h2>

            <p className="mt-2 text-sm text-[#6E7378] sm:text-base">
              {job.client}
            </p>
          </div>

          {/* Posted (Desktop) */}

          <span
            className="
        hidden
        lg:inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-[#E9E5DD]
        bg-[#FCFBF9]
        px-4
        py-2
        text-sm
        font-medium
        text-[#6E7378]
      "
          >
            <CalendarDays size={15} className="text-[#B5754A]" />
            {job.posted}
          </span>
        </div>
      </div>

      {/* Description */}

      <p className="mt-6 line-clamp-3 leading-7 text-[#555555]">
        {job.description}
      </p>

      {/* Stats */}

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
        <div className="rounded-2xl bg-[#FCFBF9] p-4">
          <div className="flex items-center gap-2">
            <IndianRupee size={18} className="text-[#B5754A]" />

            <span className="text-sm text-[#8B877F]">Budget</span>
          </div>

          <p className="mt-2 text-lg font-semibold text-[#14171A]">
            {job.budget}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FCFBF9] p-4">
          <div className="flex items-center gap-2">
            <Clock3 size={18} className="text-[#B5754A]" />

            <span className="text-sm text-[#8B877F]">Duration</span>
          </div>

          <p className="mt-2 text-lg font-semibold text-[#14171A]">
            {job.deadline}
          </p>
        </div>

        <div className="col-span-2 rounded-2xl bg-[#FCFBF9] p-4 lg:col-span-1">
          <div className="flex items-center gap-2">
            <BriefcaseBusiness size={18} className="text-[#B5754A]" />

            <span className="text-sm text-[#8B877F]">Proposals</span>
          </div>

          <p className="mt-2 text-lg font-semibold text-[#14171A]">
            {job.proposals}
          </p>
        </div>
      </div>

      {/* Footer */}

      <div
        className="
          mt-6
          flex
          flex-col
          gap-4
          border-t
          border-[#E9E5DD]
          pt-6
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <div className="hidden items-center gap-2 text-sm text-[#8B877F] sm:flex">
          <CalendarDays size={17} />
          Open for proposals
        </div>

        <Link
          to={`/login`}
          className="
            inline-flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-[#14171A]
            px-5
            py-3
            font-medium
            text-white
            transition
            hover:bg-[#25292D]
            sm:w-auto
          "
        >
          {publicView ? "View Details" : "View & Bid"}

          <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}
