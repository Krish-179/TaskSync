import { ChevronLeft, ChevronRight } from "lucide-react";

export default function JobsPagination({
  currentPage = 1,
  totalPages = 8,
  onPageChange = () => {},
}) {
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <nav
      className="
        mt-10
        flex
        flex-wrap
        items-center
        justify-center
        gap-2
      "
    >
      {/* Previous */}

      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          border
          border-[#E9E5DD]
          bg-white
          transition
          hover:border-[#B5754A]
          hover:text-[#B5754A]
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <ChevronLeft size={18} />
      </button>

      {/* Pages */}

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            border
            transition

            ${
              currentPage === page
                ? "border-[#14171A] bg-[#14171A] text-white"
                : "border-[#E9E5DD] bg-white hover:border-[#B5754A] hover:text-[#B5754A]"
            }
          `}
        >
          {page}
        </button>
      ))}

      {/* Next */}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          border
          border-[#E9E5DD]
          bg-white
          transition
          hover:border-[#B5754A]
          hover:text-[#B5754A]
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}