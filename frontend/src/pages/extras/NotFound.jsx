import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CircleAlert, Home, BriefcaseBusiness } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F4F0] px-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
        className="
          w-full
          max-w-2xl
          rounded-3xl
          border
          border-[#E9E5DD]
          bg-white
          p-8
          text-center
          shadow-sm
          sm:p-10
        "
      >
        {/* Icon */}

        <div
          className="
            mx-auto
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-3xl
            bg-[#F6F4F0]
          "
        >
          <CircleAlert size={40} className="text-[#B5754A]" />
        </div>

        {/* 404 */}
        <p className="mt-8 text-6xl font-bold tracking-tight text-[#14171A] sm:text-7xl">
          404
        </p>

        <h1 className="mt-4 text-3xl font-bold text-[#14171A]">
          Page Not Found
        </h1>

        <p className="mx-auto mt-4 max-w-md leading-7 text-[#6E7378]">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        {/* Actions */}

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-[#14171A]
              px-6
              py-3
              font-medium
              text-white
              transition
              hover:bg-[#25292D]
            "
          >
            <Home size={18} />
            Go Home
          </Link>

          <Link
            to="/jobs"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-[#E9E5DD]
              bg-white
              px-6
              py-3
              font-medium
              text-[#14171A]
              transition
              hover:border-[#B5754A]
              hover:text-[#B5754A]
            "
          >
            <BriefcaseBusiness size={18} />
            Browse Jobs
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
