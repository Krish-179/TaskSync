export default function PortfolioCard({ item }) {
  console.log(item);
  return (
    <div className="rounded-2xl border border-[#E9E5DD] bg-white p-5 transition hover:border-[#D9D4CB]">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Images */}

        <div className="lg:w-72 lg:flex-shrink-0">
          {item.files?.length ? (
            <div className="grid grid-cols-2 gap-3">
              {item.files.slice(0, 2).map((file, index) => (
                <img
                  key={index}
                  src={file.url}
                  alt={file.original_filename}
                  className="
                    aspect-[4/3]
                    w-full
                    rounded-xl
                    border
                    border-[#ECE7DF]
                    object-cover
                  "
                />
              ))}
            </div>
          ) : (
            <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-[#E9E5DD] text-sm text-[#8B877F]">
              No Preview
            </div>
          )}
        </div>

        {/* Details */}

        <div className="flex flex-1 flex-col">
          <h3 className="text-xl font-semibold text-[#14171A]">{item.title}</h3>

          {item.description && (
            <p className="mt-4 leading-7 text-[#6E7378]">{item.description}</p>
          )}

          <div className="mt-auto pt-6">
            {item.project_url ? (
              <a
                href={item.project_url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  rounded-xl
                  border
                  border-[#E9E5DD]
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-[#14171A]
                  transition
                  hover:bg-[#F6F4F0]
                "
              >
                View Project →
              </a>
            ) : (
              <span className="text-sm text-[#8B877F]">Private Project</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
