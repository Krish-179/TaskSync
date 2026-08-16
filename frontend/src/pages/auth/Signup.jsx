import { BriefcaseBusiness, LaptopMinimal } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";

export default function Signup() {
  const navigate = useNavigate();

  const roles = [
    {
      title: "Client",
      subtitle: "Hire talented freelancers",
      icon: BriefcaseBusiness,
      route: "/signup/client",
    },
    {
      title: "Freelancer",
      subtitle: "Find projects & earn money",
      icon: LaptopMinimal,
      route: "/signup/freelancer",
    },
  ];

  return (
    <AuthLayout type="signup">
      <AuthCard className="max-w-lg">

        <div className="text-center">

          <span className="inline-flex rounded-full bg-[#FFF6F1] px-3 py-1 text-xs font-semibold text-[#B5754A]">
            CREATE ACCOUNT
          </span>

          <h1 className="mt-4 text-3xl font-bold text-[#14171A]">
            Join TaskSync
          </h1>

          <p className="mt-2 text-[#8B877F]">
            Tell us how you'll use TaskSync.
          </p>

        </div>

        <div className="mt-10 space-y-5">

          {roles.map((role) => {
            const Icon = role.icon;

            return (
              <motion.button
                key={role.title}
                whileHover={{
                  y: -3,
                  scale: 1.01,
                }}
                whileTap={{
                  scale: .98,
                }}
                onClick={() => navigate(role.route)}
                className="
                  group
                  w-full
                  rounded-3xl
                  border
                  border-[#E9E5DD]
                  bg-white
                  p-6
                  transition-all
                  hover:border-[#B5754A]
                  hover:shadow-xl
                "
              >
                <div className="flex items-center">

                  <div className="
                    h-16
                    w-16
                    rounded-2xl
                    bg-[#FFF6F1]
                    flex
                    items-center
                    justify-center
                    text-[#B5754A]
                  ">
                    <Icon size={30} />
                  </div>

                  <div className="ml-5 flex-1 text-left">

                    <h3 className="text-xl font-semibold text-[#14171A]">
                      {role.title}
                    </h3>

                    <p className="mt-1 text-[#8B877F]">
                      {role.subtitle}
                    </p>

                  </div>

                  <motion.div
                    className="text-[#B5754A] text-2xl"
                    initial={{ x: 0 }}
                    whileHover={{ x: 6 }}
                  >
                    →
                  </motion.div>

                </div>

              </motion.button>
            );
          })}

        </div>

        <div className="mt-8 border-t border-[#E9E5DD] pt-6 text-center">

          <p className="text-sm text-[#8B877F]">

            Already have an account?

            <button
              onClick={() => navigate("/login")}
              className="ml-2 font-semibold text-[#B5754A] hover:underline"
            >
              Sign In
            </button>

          </p>

        </div>

      </AuthCard>
    </AuthLayout>
  );
}