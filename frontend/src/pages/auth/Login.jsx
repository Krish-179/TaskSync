import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";
import { login } from "../../services/auth";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import AuthButton from "../../components/auth/AuthButton";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        email: form.email,
        password: form.password,
      };

      const response = await login(data);

      const storage = form.remember ? localStorage : sessionStorage;

      storage.setItem("tasksync_access_token", response.data.access);
      storage.setItem("tasksync_refresh_token", response.data.refresh);
      storage.setItem(
        "tasksync_user",
        JSON.stringify({
          id: response.data.user_id,
          email: response.data.email,
          role: response.data.role,
        }),
      );

      showToast("success", "Welcome back!", "You have signed in successfully.");

      const next = searchParams.get("next");
      navigate(
        next ? decodeURIComponent(next) : `/${response.data.role}/dashboard`,
        { replace: true },
      );
    } catch (error) {
      const nonFieldError = error.response?.data?.non_field_errors?.[0];

      if (nonFieldError === "ADMIN_ACCOUNTS_MUST_USE_DJANGO_ADMIN") {
        // Full page navigation — Django's admin is a different server, not a React route.
        window.location.href =
          import.meta.env.VITE_DJANGO_ADMIN_URL ||
          "http://localhost:8000/admin/";
        return;
      }
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout type="login">
      <AuthCard className="max-w-md">
        <span className="inline-flex rounded-full bg-[#FFF5EF] px-3 py-1 text-xs font-semibold tracking-wider text-[#B5754A]">
          WELCOME BACK
        </span>

        <h1 className="mt-4 text-3xl font-bold text-[#14171A]">
          Sign in to TaskSync
        </h1>

        <p className="mt-2 text-[#8B877F]">
          Continue managing your projects, contracts and conversations.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <AuthInput
            label="Email Address"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />

          <PasswordInput
            label="Password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
          {/* Remember Me + Forgot Password */}

          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-xs sm:text-sm text-[#6E7378] cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
                className="
                  h-4
                  w-4
                  rounded
                  border-[#D8D2C8]
                  accent-[#14171A]
                "
              />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="
                text-xs
                sm:text-sm
                font-medium
                text-[#B5754A]
                whitespace-nowrap
                hover:underline
              "
            >
              Forgot Password?
            </Link>
          </div>

          <AuthButton loading={loading}>Sign In</AuthButton>
        </form>

        {/* Divider */}

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E9E5DD]" />
          </div>

          <div className="relative flex justify-center">
            <span className="bg-white px-2 sm:px-4 text-xs sm:text-sm text-[#8B877F]">
              New to TaskSync?
            </span>
          </div>
        </div>

        {/* Create Account */}

        <Link
          to="/signup"
          className="
            flex
            items-center
            justify-center
            rounded-xl
            border
            border-[#E9E5DD]
            py-3
            font-semibold
            text-[#14171A]
            transition
            hover:bg-[#F6F4F0]
          "
        >
          Create Account
        </Link>
      </AuthCard>
    </AuthLayout>
  );
}
