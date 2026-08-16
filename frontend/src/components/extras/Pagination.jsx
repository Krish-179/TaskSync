import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page = 1, totalPages = 1, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    pages.push(1);

    if (page > 3) pages.push("left");

    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (page < totalPages - 2) pages.push("right");

    pages.push(totalPages);
  }

  return (
    <div className="mt-10 flex items-center justify-center">
      <div className="flex items-center gap-2 rounded-2xl border border-[#E9E5DD] bg-white p-2 shadow-sm">
        {/* Previous */}

        <button
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            text-[#6E7378]
            transition
            hover:bg-[#F6F4F0]
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          <ChevronLeft size={18} />
        </button>

        {/* Numbers */}

        {pages.map((item, index) => {
          if (item === "left" || item === "right") {
            return (
              <span key={index} className="px-2 text-[#8B877F]">
                ...
              </span>
            );
          }

          return (
            <button
              key={item}
              onClick={() => onPageChange(item)}
              className={`
                flex
                h-10
                min-w-[40px]
                items-center
                justify-center
                rounded-xl
                px-3
                text-sm
                font-medium
                transition

                ${
                  page === item
                    ? "bg-[#14171A] text-white"
                    : "text-[#14171A] hover:bg-[#F6F4F0]"
                }
              `}
            >
              {item}
            </button>
          );
        })}

        {/* Next */}

        <button
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            text-[#6E7378]
            transition
            hover:bg-[#F6F4F0]
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
