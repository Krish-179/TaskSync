import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  MessageCircle,
  BriefcaseBusiness,
  Search,
  Send,
  Wallet,
} from "lucide-react";

const content = {
  login: {
    title: "Welcome back.",
    description:
      "Continue managing projects, contracts and conversations from one place.",
    features: [
      {
        icon: BriefcaseBusiness,
        title: "Active contracts",
        desc: "Jump back into ongoing work.",
      },
      {
        icon: MessageCircle,
        title: "Unread messages",
        desc: "Conversations are waiting for you.",
      },
      {
        icon: ShieldCheck,
        title: "Secure by default",
        desc: "Your account and data stay protected.",
      },
    ],
  },
  signup: {
    title: "Where great work begins.",
    description:
      "Join thousands of clients and freelancers collaborating securely on TaskSync.",
    features: [
      {
        icon: BriefcaseBusiness,
        title: "Post or bid on projects",
        desc: "Whichever side you're on, get started in minutes.",
      },
      {
        icon: MessageCircle,
        title: "Built-in chat",
        desc: "Communicate without leaving TaskSync.",
      },
      {
        icon: ShieldCheck,
        title: "Escrow protected",
        desc: "Payments released only after approval.",
      },
    ],
  },
  client: {
    title: "Hire exceptional freelancers.",
    description:
      "Post projects, compare bids and pay securely after work is delivered.",
    features: [
      {
        icon: BriefcaseBusiness,
        title: "Post projects",
        desc: "Receive proposals in minutes.",
      },
      {
        icon: Search,
        title: "Compare bids",
        desc: "Review proposals side by side before you choose.",
      },
      {
        icon: ShieldCheck,
        title: "Pay after approval",
        desc: "Funds release only once you're satisfied.",
      },
    ],
  },
  freelancer: {
    title: "Turn your skills into income.",
    description:
      "Bid on projects, collaborate with clients and receive secure payments.",
    features: [
      {
        icon: Send,
        title: "Submit bids",
        desc: "Pitch your price, timeline and approach.",
      },
      {
        icon: MessageCircle,
        title: "Chat with clients",
        desc: "Stay in sync without leaving TaskSync.",
      },
      {
        icon: Wallet,
        title: "Get paid securely",
        desc: "Funds are held in escrow until delivery.",
      },
    ],
  },
};

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, x: -18 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 260, damping: 22 },
  },
};

export default function AuthSidePanel({ type, role }) {
  const key =
    type === "login" || type === "forgot" || type === "reset"
      ? "login"
      : type === "signup" && !role
        ? "signup"
        : role === "freelancer"
          ? "freelancer"
          : "client";

  const current = content[key];

  return (
    <div className="hidden lg:flex relative bg-ink text-white p-14 flex-col min-h-screen h-full overflow-y-auto">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <motion.div
          className="absolute top-0 left-0 h-full w-1/3"
          style={{
            background:
              "linear-gradient(100deg, transparent, rgba(182,124,87,0.08), transparent)",
          }}
          animate={{ x: ["-40vw", "140vw"] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            repeatDelay: 3,
            ease: "easeInOut",
          }}
        />
      </div>


      <div className="relative z-10">
        <h2 className="text-4xl font-black">
          Task<span className="text-[#B5754A]">Sync</span>
        </h2>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={key}
          variants={container}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          className="relative z-10 flex-1 flex flex-col mt-10 justify-center py-10 min-h-0"
        >
          <motion.h1
            variants={item}
            className="text-4xl xl:text-5xl font-bold leading-tight"
          >
            {current.title}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-base xl:text-lg text-gray-400 leading-8 max-w-md"
          >
            {current.description}
          </motion.p>

          <div className="mt-8 space-y-7">
            {current.features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={item}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex items-center gap-4"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10"
                >
                  <feature.icon size={18} className="text-copper" />
                </motion.div>
                <div>
                  <h4 className="font-medium">{feature.title}</h4>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
