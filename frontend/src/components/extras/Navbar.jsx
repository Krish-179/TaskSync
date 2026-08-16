import { useNavigate, NavLink, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Search, Menu, X, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const navigateToSection = (id) => {
    navigate("/");

    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`/jobs?search=${encodeURIComponent(search.trim())}`);

    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-lg border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center gap-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="w-20 h-20 rounded-xl bg-ink flex items-center justify-center">
            <img
              src="/tasksync.png"
              alt="TaskSync"
              className="w-full h-full object-contain"
            />
          </div>

          <span className="text-2xl font-bold text-ink">
            Task<span className="text-copper">Sync</span>
          </span>
        </Link>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="hidden lg:flex flex-1 max-w-md mx-8"
        >
          <div className="relative w-full">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-textSecondary"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search jobs..."
              className="w-full pl-11 pr-28 py-3 rounded-xl border border-border bg-bone outline-none focus:border-copper text-ink"
            />
          </div>
        </form>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 ml-auto">
          <NavLink to="/jobs" className="text-smoke hover:text-ink transition">
            Browse Jobs
          </NavLink>

          <button
            onClick={() => navigateToSection("how-it-works")}
            className="text-smoke hover:text-ink transition"
          >
            How it Works
          </button>

          <button
            onClick={() => navigateToSection("pricing")}
            className="text-smoke hover:text-ink transition"
          >
            Pricing
          </button>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <Link to="/login" className="font-medium text-ink hover:text-copper">
            Login
          </Link>

          <Link
            to="/signup"
            className="px-5 py-3 rounded-xl bg-copper text-white hover:bg-[#9F613A] transition"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden ml-auto text-ink"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="lg:hidden bg-surface border-t border-border"
          >
            <div className="p-5">
              {/* Search */}

              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-textSecondary"
                  />

                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search jobs..."
                    className="
          w-full
          h-12
          rounded-2xl
          border
          border-border
          bg-bone
          pl-11
          pr-4
          outline-none
          focus:border-copper
        "
                  />
                </div>
              </form>

              {/* Navigation */}

              <div className="mt-5 space-y-3">
                <NavLink
                  to="/jobs"
                  onClick={() => setOpen(false)}
                  className="
    flex
    items-center
    justify-between
    rounded-xl
    px-2
    py-3
    font-medium
    text-[#14171A]
    transition-colors
    hover:text-[#B5754A]
  "
                >
                  Browse Jobs
                  <ChevronRight size={18} className="text-[#A9A39A]" />
                </NavLink>

                <button
                  onClick={() => {
                    navigateToSection("how-it-works");
                    setOpen(false);
                  }}
                  className="
    flex
    w-full
    items-center
    justify-between
    rounded-xl
    px-2
    py-3
    font-medium
    text-[#14171A]
    transition-colors
    hover:text-[#B5754A]
  "
                >
                  How it Works
                  <ChevronRight size={18} className="text-[#A9A39A]" />
                </button>

                <button
                  onClick={() => {
                    navigateToSection("pricing");
                    setOpen(false);
                  }}
                  className="
    flex
    items-center
    w-full
    justify-between
    rounded-xl
    px-2
    py-3
    font-medium
    text-[#14171A]
    transition-colors
    hover:text-[#B5754A]
  "
                >
                  Pricing
                  <ChevronRight size={18} className="text-[#A9A39A]" />
                </button>
              </div>

              {/* Auth */}

              <div className="mt-6 space-y-3 border-t border-border pt-6">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="
        flex
        justify-center
        rounded-2xl
        border
        border-border
        py-3.5
        font-medium
        text-ink
        transition
        hover:border-copper
        hover:text-copper
      "
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="
        flex
        justify-center
        rounded-2xl
        bg-copper
        py-3.5
        font-medium
        text-white
        transition
        hover:bg-[#9F613A]
      "
                >
                  Create Account
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
