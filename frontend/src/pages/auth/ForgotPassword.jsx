import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";
import { forgotPassword } from "../../services/auth";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

export default function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = { email: email };

      await forgotPassword(data);

      showToast(
        "success",
        "OTP sent",
        "A password reset verification code has been sent to your email.",
      );

      navigate("/verify-otp", {
        state: { email: data.email },
      });
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout type="forgot">
      <AuthCard className="max-w-md">
        <span className="mt-8 inline-flex rounded-full bg-[#FFF5EF] px-3 py-1 text-xs font-semibold tracking-wider text-[#B5754A]">
          FORGOT PASSWORD
        </span>

        <h1 className="mt-4 text-3xl font-bold text-[#14171A]">
          Forgot your password?
        </h1>

        <p className="mt-2 leading-7 text-[#8B877F]">
          Enter the email associated with your account and we'll send you a
          verification code to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <AuthInput
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
          />
          <AuthButton className="mt-8" loading={loading}>
            Send Verification Code
          </AuthButton>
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
