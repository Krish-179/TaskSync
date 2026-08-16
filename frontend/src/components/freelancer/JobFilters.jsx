import { getCategories } from "../../services/auth";
import { useToast } from "../../context/ToastContext";
import { useState, useEffect } from "react";

export default function JobFilters({
  category,
  budget,
  sort,
  onCategoryChange,
  onBudgetChange,
  onSortChange,
}) {
  const [categories, setCategories] = useState([]);
  const { showToast } = useToast();
  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {/* Category */}

      <select
        value={category}
        className="rounded-2xl
          border
          border-[#E9E5DD]
          bg-white
          px-4
          py-3
          text-[#14171A]
          outline-none
          transition
          cursor-pointer"
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">All Categories</option>

        {categories.map((category) => (
          <option key={category.id} value={category.name}>
            {category.name}
          </option>
        ))}
      </select>

      {/* Budget */}

      <select
        value={budget}
        onChange={(e) => onBudgetChange(e.target.value)}
        className="
          rounded-2xl
          border
          border-[#E9E5DD]
          bg-white
          px-4
          py-3
          text-[#14171A]
          outline-none
          transition
          cursor-pointer
        "
      >
        <option value="">Any Budget</option>
        <option value="10000">Under ₹10,000</option>
        <option value="25000">₹10,000 – ₹25,000</option>
        <option value="50000">₹25,000 – ₹50,000</option>
        <option value="50001">Above ₹50,000</option>
      </select>

      {/* Sort */}

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="
          rounded-2xl
          border
          border-[#E9E5DD]
          bg-white
          px-4
          py-3
          text-[#14171A]
          outline-none
          transition
          cursor-pointer
        "
      >
        <option value="newest">Newest</option>
        <option value="budget_high">Highest Budget</option>
        <option value="budget_low">Lowest Budget</option>
        <option value="deadline">Deadline</option>
      </select>
    </div>
  );
}
