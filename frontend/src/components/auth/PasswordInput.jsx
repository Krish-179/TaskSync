import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";

export default function PasswordInput({
  label,
  name,
  value,
  onChange,
  placeholder = "Enter password",
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-semibold text-[#15171A]">
        {label}
      </label>

      <div className="relative">
        <motion.input
          whileFocus={{
            scale: 1.01,
          }}
          id={name}
          name={name}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="
            w-full
            h-14
            rounded-2xl
            border
            border-[#E9E5DD]
            bg-[#FAF9F6]
            px-5
            pr-14
            outline-none
            transition-all
            duration-300
            focus:border-[#B5754A]
            focus:bg-white
            focus:ring-4
            focus:ring-[#B5754A]/10
          "
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="
            absolute
            right-5
            top-1/2
            -translate-y-1/2
            text-[#8B877F]
            hover:text-[#14171A]
            transition
          "
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </div>
  );
}
