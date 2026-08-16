import { Briefcase, Laptop } from "lucide-react";
import { motion } from "framer-motion";

const roles = [
  {
    value: "client",
    title: "Client",
    subtitle: "Hire Talent",
    icon: Briefcase,
  },
  {
    value: "freelancer",
    title: "Freelancer",
    subtitle: "Find Work",
    icon: Laptop,
  },
];

export default function RoleSelector({ role, setRole }) {
  return (
    <div className="grid grid-cols-2 gap-5">
      {roles.map((item) => {
        const Icon = item.icon;

        return (
          <motion.button
            whileHover={{
              y: -5,
            }}
            whileTap={{
              scale: 0.97,
            }}
            key={item.value}
            type="button"
            onClick={() => setRole(item.value)}
            className={`
              rounded-3xl
              border
              p-6
              text-left
              transition
              ${
                role === item.value
                  ? "border-[#B5754A] bg-[#FFF8F4]"
                  : "border-[#E9E5DD] bg-white"
              }
            `}
          >
            <Icon size={32} className="text-[#B5754A]" />

            <h3 className="mt-6 font-bold text-lg">{item.title}</h3>

            <p className="text-[#8B877F]">{item.subtitle}</p>
          </motion.button>
        );
      })}
    </div>
  );
}
