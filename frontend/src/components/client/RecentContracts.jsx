import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";

export default function RecentContracts({
  contracts = [],
  onViewAll,
  onContractClick,
}) {
  const statusStyles = {
    active: "bg-green-100 text-green-700",
    delivered: "bg-yellow-100 text-yellow-700",
    completed: "bg-blue-100 text-blue-700",
    disputed: "bg-red-100 text-red-700",
    cancelled: "bg-gray-100 text-gray-700",
  };

  const statusLabels = {
    active: "Active",
    delivered: "Delivered",
    completed: "Completed",
    disputed: "Disputed",
    cancelled: "Cancelled",
  };

  return (
    <section className="flex flex-col rounded-3xl border border-[#E9E5DD] bg-white shadow-sm">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-[#F3F0EB] px-6 py-5">
        <div>
          <h2 className="text-xl font-semibold text-[#14171A]">
            Recent Contracts
          </h2>

          <p className="mt-1 text-sm text-[#8B877F]">
            Your latest active contracts.
          </p>
        </div>

        <button
        onClick={onViewAll}
  className="
    group
    flex
    items-center
    gap-2
    rounded-lg
    px-2
    py-1.5
    text-sm
    font-medium
    text-[#B5754A]
    transition-colors
    hover:bg-[#F6F4F0]
  "
>
  View All

  <ArrowRight
    size={16}
    className="transition-transform group-hover:translate-x-0.5"
  />
</button>
      </div>

      {/* Empty */}

      {contracts.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-16 text-center">
          <div className="rounded-2xl bg-[#FFF5EF] p-4">
            <FileText size={28} className="text-[#B5754A]" />
          </div>

          <h3 className="mt-5 text-lg font-semibold text-[#14171A]">
            No contracts yet
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#8B877F]">
            Accepted bids will appear here once a contract is created.
          </p>
        </div>
      ) : (
        <div>
          {contracts.map((contract) => (
            <motion.button
              key={contract.id}
              whileHover={{
    scale: 1.005,
  }}
  transition={{
    duration: 0.15,
  }}
              onClick={() => onContractClick(contract.id)}
              className="flex w-full flex-col gap-4 border-b border-[#F3F0EB] px-6 py-5 text-left transition hover:bg-[#FCFBF9] last:border-b-0"
            >
              <div>
                <h3 className="truncate font-semibold text-[#14171A]">
                  {contract.job_title}
                </h3>

                <p className="mt-2 text-sm text-[#8B877F]">
                  {`${contract.freelancer_first_name} ${contract.freelancer_last_name}`}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-semibold text-[#14171A]">
                  ₹{contract.agreed_price.toLocaleString()}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    statusStyles[contract.status]
                  }`}
                >
                  {statusLabels[contract.status]}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </section>
  );
}
