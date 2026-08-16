import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  FileText,
  MessageSquare,
  CreditCard,
  User,
  LogOut,
  Coins,
  Menu,
  X,
  Gavel,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import clearAuthStorage from "../../helper/clearAuthStorage";
import getErrorMessage from "../../helper/getErrorMessage";
import { useToast } from "../../context/ToastContext";
import { getUser } from "../../services/auth";

const navigation = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/freelancer/dashboard",
  },
  {
    id: "jobs",
    label: "Browse Jobs",
    icon: BriefcaseBusiness,
    path: "/freelancer/jobs",
  },
  {
    id: "bids",
    label: "My Bids",
    icon: Gavel,
    path: "/freelancer/bids",
  },
  {
    id: "contracts",
    label: "Contracts",
    icon: FileText,
    path: "/freelancer/contracts",
  },
  {
    id: "messages",
    label: "Messages",
    icon: MessageSquare,
    path: "/freelancer/messages",
  },
  {
    id: "payments",
    label: "Payments",
    icon: CreditCard,
    path: "/freelancer/payments",
  },
  {
    id: "credits",
    label: "Credits",
    icon: Coins,
    path: "/freelancer/credits",
  },
  {
    id: "profile",
    label: "Profile",
    icon: User,
    path: "/freelancer/profile",
  },
];

export default function Sidebar({ active }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getUser();
        setUser(response.data);
      } catch (error) {
        const { title, message } = getErrorMessage(error);
        showToast("error", title, message);
      }
    };
    fetchUser();
  }, []);

  const initials = `${user?.first_name} ${user?.last_name}`
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      {/* Mobile Navbar */}

      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#E9E5DD] bg-white px-5 py-4 lg:hidden">
        <button
          onClick={() => setOpen(true)}
          className="rounded-lg p-2 transition hover:bg-[#F6F4F0]"
        >
          <Menu size={22} />
        </button>

        <h1 className="text-2xl font-black tracking-tight text-[#14171A]">
          Task<span className="text-[#B5754A]">Sync</span>
        </h1>

        {user?.avatar_url ? (
          <img
            src={user.avatar_url}
            alt={user.name}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#14171A] text-sm font-bold text-white">
            {initials}
          </div>
        )}
      </div>

      {/* Overlay */}

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
          fixed
          inset-y-0
          left-0
          z-50
          flex
          w-72
          flex-col
          border-r
          border-[#E9E5DD]
          bg-white
          transition-transform
          duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}

        <div className="flex-shrink-0">
          <div className="flex items-center justify-between px-8 pb-6 pt-8">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-[#14171A]">
                Task<span className="text-[#B5754A]">Sync</span>
              </h1>

              <p className="mt-2 text-sm text-[#8B877F]">
                Freelancer Workspace
              </p>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="rounded-lg p-2 transition hover:bg-[#F6F4F0] lg:hidden"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Navigation */}

        <nav className="flex-1 overflow-y-auto px-4">
          <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B877F]">
            Main
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;

            return (
              <motion.div key={item.id} whileTap={{ scale: 0.98 }}>
                <Link
                  to={item.path}
                  onClick={() => {
                    setOpen(false);
                    window.scrollTo(0, 0);
                  }}
                  className={`
                    mb-2
                    flex
                    w-full
                    items-center
                    gap-4
                    rounded-2xl
                    px-4
                    py-3
                    transition-all

                    ${
                      isActive
                        ? "bg-[#14171A] text-white shadow-sm"
                        : "text-[#6E7378] hover:bg-[#F6F4F0] hover:text-[#14171A]"
                    }
                  `}
                >
                  <Icon
                    size={20}
                    className={isActive ? "text-[#D89A63]" : ""}
                  />

                  <span className="font-medium">{item.label}</span>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Logout */}

        <div className="flex-shrink-0 border-t border-[#E9E5DD] p-4">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              clearAuthStorage();
              setOpen(false);
              navigate("/", { replace: true });
            }}
            className="
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              px-4
              py-3
              text-[#C23B3B]
              transition-all
              hover:bg-red-50
            "
          >
            <LogOut size={20} />

            <span className="font-medium">Logout</span>
          </motion.button>
        </div>
      </aside>
    </>
  );
}
