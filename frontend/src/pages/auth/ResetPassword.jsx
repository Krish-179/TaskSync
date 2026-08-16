import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";
import { useToast } from "../../context/ToastContext";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import PasswordInput from "../../components/auth/PasswordInput";
import AuthButton from "../../components/auth/AuthButton";

export default function ResetPassword() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { state } = useLocation();
  const { showToast } = useToast();
  const email = state?.email;

  useEffect(() => {
    if (!state) {
      navigate("/login", { replace: true });
    }
  }, [email, navigate]);
  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      showToast(
        "error",
        "Passwords do not match",
        "Please enter the same password in both fields.",
      );
      return;
    }
    setLoading(true);
    try {
      const data = { email: email, password: form.password };
      console.log(data)
      await resetPassword(data);

      showToast(
        "success",
        "Password updated",
        "Your password has been reset successfully. Please sign in.",
      );
      navigate("/login", { replace: true });
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout type="reset">
      <AuthCard className="max-w-md">
        <span className="inline-flex rounded-full bg-[#FFF5EF] px-3 py-1 text-xs font-semibold tracking-wider text-[#B5754A]">
          RESET PASSWORD
        </span>

        <h1 className="mt-4 text-3xl font-bold text-[#14171A]">
          Create a New Password
        </h1>

        <p className="mt-2 leading-7 text-[#8B877F]">
          Your new password should be different from your previous password.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <PasswordInput
            label="New Password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />

          <PasswordInput
            label="Confirm Password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          <div className="pt-2">
            <AuthButton loading={loading}>Reset Password</AuthButton>
          </div>
        </form>

        {/* Divider */}

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E9E5DD]" />
          </div>

          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-sm text-[#8B877F]">
              Remember your password?
            </span>
          </div>
        </div>

        {/* Back to Login */}

        <Link
          to="/login"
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
          Sign In
        </Link>
      </AuthCard>
    </AuthLayout>
  );
}
