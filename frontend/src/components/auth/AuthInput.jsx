import { motion } from "framer-motion";

export default function AuthInput({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete = "off",
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-semibold text-[#15171A]">
        {label}
      </label>

      <motion.input
        whileFocus={{
          scale: 1.01,
        }}
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="
          w-full
          h-14
          rounded-2xl
          border
          border-[#E9E5DD]
          bg-[#FAF9F6]
          px-5
          text-[#14171A]
          placeholder:text-[#8B877F]
          outline-none
          transition-all
          duration-300
          focus:border-[#B5754A]
          focus:bg-white
          focus:ring-4
          focus:ring-[#B5754A]/10
        "
      />
    </div>
  );
}