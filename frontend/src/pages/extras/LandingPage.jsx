import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Star,
  Search,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Upload,
  MessageSquare,
  Briefcase,
  FileText,
  Send,
  Handshake,
  BadgeCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../../components/extras/Navbar";
import Footer from "../../components/extras/Footer";
import PageLoader from "../../components/extras/PageLoader";
import {
  getFeaturedJobs,
  getPlatformStats,
  getTestimonials,
} from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";
import { useToast } from "../../context/ToastContext";

export default function LandingPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const { showToast } = useToast();
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const token =
      localStorage.getItem("tasksync_access_token") ||
      sessionStorage.getItem("tasksync_access_token");

    const userString =
      localStorage.getItem("tasksync_user") ||
      sessionStorage.getItem("tasksync_user");

    if (!token || !userString) return;

    try {
      const user = JSON.parse(userString);

      navigate(`/${user.role}/dashboard`, { replace: true });
    } catch (error) {
      console.error("Invalid user data in storage:", error);
    }
  }, [navigate]);

  const fetchData = async () => {
    const [jobsResult, statsResult, testimonialsResult] =
      await Promise.allSettled([
        getFeaturedJobs(),
        getPlatformStats(),
        getTestimonials(),
      ]);

    if (jobsResult.status === "fulfilled") {
      setJobs(jobsResult.value.data);
    } else {
      console.error("Failed to load featured jobs:", jobsResult.reason);
    }

    if (statsResult.status === "fulfilled") {
      setStats(statsResult.value.data);
    } else {
      console.error("Failed to load platform stats:", statsResult.reason);
    }

    if (testimonialsResult.status === "fulfilled") {
      setTestimonials(testimonialsResult.value.data);
    } else {
      console.error("Failed to load testimonials:", testimonialsResult.reason);
    }

    // One section failing (e.g. testimonials empty/erroring) shouldn't
    // interrupt a first-time visitor with a toast. Only surface an error
    // if the entire page's data failed to load.
    const allFailed = [jobsResult, statsResult, testimonialsResult].every(
      (r) => r.status === "rejected",
    );

    if (allFailed) {
      const { title, message } = getErrorMessage(jobsResult.reason);
      showToast("error", title, message);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <>
      <Navbar />
      <Hero />
      <Stats stats={stats} />
      <FeaturedJobs jobs={jobs} />
      <HowItWorks />
      <WhyTaskSync />
      <Pricing />
      <Testimonials testimonials={testimonials} />
      <CTA />
      <Footer />
    </>
  );
}

const steps = [
  {
    icon: FileText,
    title: "Post Your Job",
    desc: "Describe your project, budget and deadline in just a few minutes.",
  },
  {
    icon: Send,
    title: "Receive Bids",
    desc: "Talented freelancers submit competitive proposals for your project.",
  },
  {
    icon: Handshake,
    title: "Hire the Best",
    desc: "Compare bids, reviews and portfolios before choosing a freelancer.",
  },
  {
    icon: BadgeCheck,
    title: "Secure Delivery",
    desc: "Approve the completed work and safely release escrow payment.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "₹99",
    credits: "5 Credits",
    desc: "Perfect for beginners.",
  },
  {
    name: "Professional",
    price: "₹399",
    credits: "25 Credits",
    desc: "Most popular choice.",
    featured: true,
  },
  {
    name: "Business",
    price: "₹699",
    credits: "50 Credits",
    desc: "For power freelancers.",
  },
];

function Pricing() {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <p className="text-copper font-semibold uppercase tracking-wider">
            Credits
          </p>
          <h2 className="text-5xl font-bold mt-4 text-ink">
            Purchase Bid Credits
          </h2>
          <p className="mt-5 text-smoke">
            Every new freelancer receives
            <span className="font-semibold text-ink"> 1 Free Credit </span>
            after signing up.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl border bg-surface p-8 transition hover:-translate-y-2 ${
                plan.featured ? "border-copper scale-105" : "border-border"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-copper text-white px-4 py-1 rounded-full text-sm whitespace-nowrap">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold text-ink">{plan.name}</h3>
              <div className="mt-8">
                <h2 className="text-5xl font-bold text-ink">{plan.price}</h2>
                <p className="mt-4 text-ink">{plan.credits}</p>
                <p className="mt-2 text-smoke">{plan.desc}</p>
              </div>
              <button
                onClick={() => navigate("/signup/freelancer")}
                className={`w-full mt-10 py-3 rounded-xl text-white transition ${
                  plan.featured
                    ? "bg-copper hover:bg-[#9F613A]"
                    : "bg-ink hover:bg-ink/90"
                }`}
              >
                Buy Credits
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: ShieldCheck,
    title: "Escrow Protection",
    desc: "Payments stay protected until work is approved.",
  },
  {
    icon: MessageCircle,
    title: "Real-time Chat",
    desc: "Communicate instantly without switching platforms.",
  },
  {
    icon: Upload,
    title: "Secure File Sharing",
    desc: "Upload designs, documents and deliverables safely.",
  },
  {
    icon: Star,
    title: "Verified Reviews",
    desc: "Build trust through transparent ratings and feedback.",
  },
];

function WhyTaskSync() {
  return (
    <section className="py-28 bg-bone">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-copper font-semibold uppercase tracking-wider">
            Why Choose Us
          </p>
          <h2 className="text-5xl font-bold mt-4 text-ink">
            Everything you need to manage freelance work.
          </h2>
          <p className="mt-6 text-smoke leading-8">
            TaskSync combines hiring, communication, file sharing and secure
            payments into one seamless experience.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-surface rounded-2xl border border-border p-8 hover:shadow-lg transition"
            >
              <feature.icon size={32} className="text-copper" />
              <h3 className="mt-6 font-bold text-xl text-ink">
                {feature.title}
              </h3>
              <p className="mt-4 text-smoke leading-7">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <p className="text-copper font-semibold uppercase tracking-wider">
            Process
          </p>
          <h2 className="text-5xl font-bold mt-4 text-ink">
            How TaskSync Works
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-smoke">
            Hiring the right freelancer shouldn't be complicated. Our
            streamlined workflow keeps projects organized from start to finish.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="relative rounded-2xl border border-border bg-bone p-8"
            >
              <div className="w-14 h-14 rounded-xl bg-ink text-white flex items-center justify-center">
                <step.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mt-8 text-ink">{step.title}</h3>
              <p className="mt-4 text-smoke leading-7">{step.desc}</p>
              <span className="absolute top-6 right-6 text-5xl font-bold text-border">
                0{index + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-ink">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold text-white leading-tight">
          Ready to build
          <br />
          something amazing?
        </h2>
        <p className="mt-8 text-lg text-gray-300">
          Join thousands of clients and freelancers already using TaskSync.
        </p>
        <div className="flex flex-wrap justify-center gap-5 mt-12">
          <button
            onClick={() => navigate("/signup")}
            className="px-8 py-4 rounded-xl bg-copper hover:bg-[#9F613A] text-white flex items-center gap-2 transition"
          >
            Get Started
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => navigate("/jobs")}
            className="px-8 py-4 rounded-xl border border-gray-700 text-white hover:bg-white hover:text-ink transition"
          >
            Browse Jobs
          </button>
        </div>
      </div>
    </section>
  );
}

function formatCount(n) {
  if (n >= 1000) {
    return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K+`;
  }
  return `${n}`;
}

function FeaturedJobs({ jobs }) {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-bone">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-14">
          <div>
            <p className="text-copper font-semibold">Opportunities</p>
            <h2 className="text-5xl font-bold mt-2 text-ink">Featured Jobs</h2>
          </div>
          <button
            onClick={() => navigate("/jobs")}
            className="hidden md:flex items-center gap-2 text-ink hover:text-copper transition"
          >
            Browse All
            <ArrowRight size={18} />
          </button>
        </div>

        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-16 text-center">
            <p className="text-smoke">
              No open jobs right now — check back soon.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job) => (
              <motion.div
                whileHover={{ y: -6 }}
                key={job.id}
                className="rounded-2xl bg-surface border border-border p-7"
              >
                <span className="inline-flex px-3 py-1 rounded-full bg-bone text-sm text-ink">
                  {job.category_name}
                </span>
                <h3 className="text-2xl font-bold mt-5 text-ink">
                  {job.title}
                </h3>
                <div className="mt-8 flex justify-between">
                  <div>
                    <p className="text-sm text-smoke">Budget</p>
                    <p className="font-semibold text-ink">
                      {job.budget_display}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-smoke">Deadline</p>
                    <p className="font-semibold text-ink">
                      {job.deadline_display}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/login`)}
                  className="mt-8 w-full py-3 rounded-xl border border-border hover:bg-ink hover:text-white transition"
                >
                  View Details
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Stats({ stats }) {
  const displayStats = stats
    ? [
        {
          number: formatCount(stats.projects_posted),
          title: "Projects Posted",
        },
        { number: `${stats.average_rating}★`, title: "Average Rating" },
        {
          number: `${stats.successful_contracts_pct}%`,
          title: "Successful Contracts",
        },
        { number: formatCount(stats.freelancers_count), title: "Freelancers" },
      ]
    : [];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayStats.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5 }}
            className="rounded-2xl border border-border p-8 text-center"
          >
            <h2 className="text-5xl font-bold text-ink">{item.number}</h2>
            <p className="mt-4 text-smoke">{item.title}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TestimonialAvatar({ name, avatarUrl }) {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className="w-14 h-14 rounded-full object-cover border-2 border-border"
      />
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="w-14 h-14 rounded-full border-2 border-border bg-bone text-ink font-bold flex items-center justify-center">
      {initials}
    </div>
  );
}

function Testimonials({ testimonials }) {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-28 bg-bone">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <p className="text-copper font-semibold">Testimonials</p>
          <h2 className="text-5xl font-bold mt-3 text-ink">
            Loved by Clients & Freelancers
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">
          {testimonials.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              className="bg-surface rounded-3xl border border-border p-8"
            >
              <div className="flex gap-1 text-copper">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="mt-6 leading-8 text-smoke">"{item.comment}"</p>
              <div className="mt-8 flex items-center gap-4">
                <TestimonialAvatar
                  name={item.name}
                  avatarUrl={item.avatar_url}
                />
                <div>
                  <h4 className="font-bold text-lg text-ink">{item.name}</h4>
                  <p className="text-textSecondary text-sm">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="bg-bone pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex px-4 py-2 rounded-full border border-border bg-surface text-sm font-medium text-copper">
            Freelance Marketplace
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-ink leading-tight mt-8">
            Hire the
            <br />
            right freelancer.
          </h1>
          <p className="mt-8 text-lg leading-8 text-smoke max-w-xl">
            Post projects, receive competitive bids, chat in real time, and
            release payment only after successful delivery through escrow.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <button
              onClick={() => navigate("/signup/client")}
              className="px-8 py-4 rounded-xl bg-copper text-white font-semibold hover:bg-[#9D6038] transition flex items-center gap-2"
            >
              Post a Job
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => navigate("/jobs")}
              className="px-8 py-4 rounded-xl border border-border bg-surface hover:border-copper transition text-ink"
            >
              Find Work
            </button>
          </div>
          <div className="flex flex-wrap gap-8 mt-12">
            <div className="flex items-center gap-3 text-ink">
              <ShieldCheck className="text-success" />
              <span>Secure Escrow</span>
            </div>
            <div className="flex items-center gap-3 text-ink">
              <MessageSquare className="text-success" />
              <span>Live Chat</span>
            </div>
            <div className="flex items-center gap-3 text-ink">
              <Briefcase className="text-success" />
              <span>Verified Talent</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="rounded-3xl border border-border bg-surface p-8 shadow-sm">
            <div className="space-y-6">
              <div className="rounded-2xl border border-border p-6">
                <div className="flex justify-between">
                  <div>
                    <p className="font-semibold text-xl text-ink">
                      React Dashboard
                    </p>
                    <p className="text-smoke">UI / Frontend</p>
                  </div>
                  <span className="text-copper font-bold">₹15,000</span>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-bone p-5">
                <div className="flex justify-between">
                  <div>
                    <p className="font-semibold text-ink">John Carter</p>
                    <p className="text-sm text-smoke">⭐ 4.9 Rating</p>
                  </div>
                  <button className="text-copper font-medium">View Bid</button>
                </div>
              </div>
              <div className="rounded-2xl bg-ink text-white p-6">
                <p className="text-sm uppercase tracking-widest opacity-70">
                  Escrow
                </p>
                <h2 className="text-4xl font-bold mt-3">Protected</h2>
                <p className="mt-3 opacity-70">
                  Payment released only after approval.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
