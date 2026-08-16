import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/extras/LandingPage";
import Jobs from "./pages/extras/Jobs";
import Signup from "./pages/auth/Signup";
import ClientSignup from "./pages/auth/ClientSignup";
import FreelancerSignup from "./pages/auth/FreelancerSignup";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyOTP from "./pages/auth/VerifyOTP";
import ResetPassword from "./pages/auth/ResetPassword";
import ClientDashboard from "./pages/client/Dashboard";
import ClientJobs from "./pages/client/Jobs";
import JobDetails from "./pages/client/JobDetails";
import Contracts from "./pages/client/Contracts";
import ContractDetails from "./pages/client/ContractDetails";
import Messages from "./pages/extras/Messages";
import Profile from "./pages/client/Profile";
import Payments from "./pages/client/Payments";
import FreelancerDashboard from "./pages/freelancer/Dashboard";
import FreelancerJobs from "./pages/freelancer/BrowseJobs";
import FreelancerJobDetails from "./pages/freelancer/JobDetails";
import MyBids from "./pages/freelancer/MyBids";
import FreelancerContracts from "./pages/freelancer/Contracts";
import FreelancerContractsDetails from "./pages/freelancer/ContractDetails";
import ClientSidebar from "./components/client/Sidebar";
import FreelancerSidebar from "./components/freelancer/Sidebar";
import FreelancerPayments from "./pages/freelancer/Payment";
import FreelancerProfile from "./pages/freelancer/Profile";
import FreelancerCredits from "./pages/freelancer/Credits";
import NotFound from "./pages/extras/NotFound";
import ServerError from "./pages/extras/ServerError";
import ProtectedRoute from "./components/extras/ProtectedRoute";

// Pages will be built out in Phase 2. This is just a routing skeleton
// so the project boots and the structure is clear from day one.

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signup/client" element={<ClientSignup />} />
      <Route path="/signup/freelancer" element={<FreelancerSignup />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Client Routes */}
      <Route element={<ProtectedRoute role="client" />}>
        <Route path="/client/dashboard" element={<ClientDashboard />} />
        <Route path="/client/jobs" element={<ClientJobs />} />
        <Route path="/client/jobdetails/:jobId" element={<JobDetails />} />
        <Route path="/client/contracts" element={<Contracts />} />
        <Route path="/client/contractdetails/:contractId" element={<ContractDetails />} />
        <Route path="/client/payments" element={<Payments />} />
        <Route
          path="/client/messages"
          element={<Messages sidebar={ClientSidebar} role="client" />}
        />
        <Route path="/client/profile" element={<Profile />} />
      </Route>

      {/* Freelancer Routes */}
      <Route element={<ProtectedRoute role="freelancer" />}>
        <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />
        <Route path="/freelancer/jobs" element={<FreelancerJobs />} />
        <Route
          path="/freelancer/jobdetails/:jobId"
          element={<FreelancerJobDetails />}
        />
        <Route path="/freelancer/bids" element={<MyBids />} />
        <Route path="/freelancer/contracts" element={<FreelancerContracts />} />
        <Route
          path="/freelancer/contractdetails/:contractId"
          element={<FreelancerContractsDetails />}
        />
        <Route path="/freelancer/credits" element={<FreelancerCredits />} />
        <Route path="/freelancer/payments" element={<FreelancerPayments />} />
        <Route path="/freelancer/profile" element={<FreelancerProfile />} />
        <Route
          path="/freelancer/messages"
          element={<Messages sidebar={FreelancerSidebar} role="freelancer" />}
        />
      </Route>

      {/* Error Pages */}
      <Route path="/500" element={<ServerError />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
