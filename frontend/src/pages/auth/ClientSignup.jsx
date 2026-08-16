import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { use } from "react";
import { useToast } from "../../context/ToastContext";
import { register } from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import AuthButton from "../../components/auth/AuthButton";

export default function ClientSignup() {
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    company_name: "",
    password: "",
    confirm_password: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirm_password) {
      showToast(
        "error",
        "Passwords do not match",
        "Please enter the same password in both fields.",
      );
      return;
    }

    setLoading(true);

    try {
      const data = {
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        company_name: form.company_name,
        password: form.password,
        role: "client",
      };

      await register(data);

      showToast(
        "success",
        "Account created",
        "OTP has been sent to your email.",
      );

      navigate("/verify-otp", {
        state: { email: data.email, role: data.role },
      });
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout type="signup" role="client">
      <AuthCard className="max-w-lg">
        <span className="inline-flex items-center rounded-full bg-[#FFF5EF] px-3 py-1 text-xs font-semibold tracking-wider text-[#B5754A]">
          CLIENT ACCOUNT
        </span>

        <h1 className="mt-4 text-3xl font-bold text-[#14171A]">
          Create your account
        </h1>

        <p className="mt-2 text-[#8B877F]">
          Start posting projects and hire talented freelancers.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {/* First + Last */}

          <div className="grid grid-cols-2 gap-4">
            <AuthInput
              label="First Name"
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              placeholder="John"
            />

            <AuthInput
              label="Last Name"
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              placeholder="Doe"
            />
          </div>

          <AuthInput
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />

          <AuthInput
            label="Business Name"
            name="company_name"
            value={form.company_name}
            onChange={handleChange}
            placeholder="Acme Technologies"
          />

          <PasswordInput
            label="Password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />

          <PasswordInput
            label="Confirm Password"
            name="confirm_password"
            value={form.confirm_password}
            onChange={handleChange}
          />
          <AuthButton className="mt-8" loading={loading}>
            Create Client Account
          </AuthButton>
        </form>

        <div className="mt-8 border-t border-[#E9E5DD] pt-5 text-center">
          <div className="flex flex-wrap justify-center gap-1 text-sm">
            <span className="text-[#8B877F]">Already have an account?</span>

            <Link
              to="/login"
              className="font-semibold text-[#B5754A] hover:underline"
            >
              Sign In
            </Link>
          </div>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
