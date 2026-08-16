import { useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  verifyOTP,
  resendOTP,
  verifyResetOTP,
  resendResetOTP,
} from "../../services/auth";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthButton from "../../components/auth/AuthButton";
import OTPInput from "../../components/auth/OTPInput";

export default function VerifyOTP() {
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [otp, setOtp] = useState("");
  const [seconds, setSeconds] = useState(60);
  const { state } = useLocation();
  const email = state?.email;
  const role = state?.role;
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state) {
      navigate("/signup", { replace: true });
    }
  }, [email, role, navigate]);
  useEffect(() => {
    if (seconds === 0) return;

    const timer = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        email: email,
        otp: otp,
      };

      if (role) {
        const response = await verifyOTP(data);

        const { access, refresh } = response.data;

        localStorage.setItem("tasksync_access_token", access);
        localStorage.setItem("tasksync_refresh_token", refresh);
        localStorage.setItem(
          "tasksync_user",
          JSON.stringify({ email: email, role: role }),
        );

        showToast(
          "success",
          "Email verified",
          "Your account has been successfully verified.",
        );

        navigate(`/${role}/dashboard`, { replace: true });
      } else {
        data.otp = data.otp.join("");

        await verifyResetOTP(data);

        showToast(
          "success",
          "OTP verified",
          "You can now create a new password.",
        );

        navigate("/reset-password", { state: { email: email } });
      }
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (seconds > 0 || resending) return;

    setResending(true);

    try {
      if (role) {
        await resendOTP({ email });
      } else {
        await resendResetOTP({ email });
      }

      showToast(
        "success",
        "OTP sent",
        "A new verification code has been sent to your email.",
      );

      setSeconds(60);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setResending(false);
    }
  };

  const formatTime = () => {
    const min = String(Math.floor(seconds / 60)).padStart(2, "0");
    const sec = String(seconds % 60).padStart(2, "0");

    return `${min}:${sec}`;
  };

  return (
    <AuthLayout type="verify">
      <AuthCard className="max-w-md">
        <span className="inline-flex rounded-full bg-[#FFF5EF] px-3 py-1 text-xs font-semibold tracking-wider text-[#B5754A]">
          VERIFY EMAIL
        </span>

        <h1 className="mt-4 text-3xl font-bold text-[#14171A]">
          Enter Verification Code
        </h1>

        <p className="mt-2 leading-7 text-[#8B877F]">
          We've sent a 6-digit verification code to
        </p>

        <p className="mt-1 font-semibold text-[#14171A]">{email}</p>

        <form onSubmit={handleSubmit} className="mt-8">
          <OTPInput value={otp} onChange={setOtp} length={6} />
          <div className="mt-8 text-center">
            <p className="text-sm text-[#8B877F]">Didn't receive the code?</p>

            {seconds > 0 ? (
              <p className="mt-2 text-sm font-medium text-[#B5754A]">
                Resend in {formatTime()}
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                disabled={resending}
                className="
      mt-2
      text-sm
      font-semibold
      text-[#B5754A]
      transition
      hover:underline
      disabled:opacity-60
      disabled:cursor-not-allowed
    "
              >
                {resending ? "Sending..." : "Resend Code"}
              </button>
            )}
          </div>

          <div className="mt-8">
            <AuthButton disabled={otp.length !== 6} loading={loading}>
              Verify Code
            </AuthButton>
          </div>
        </form>

        {/* Divider */}

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E9E5DD]" />
          </div>

          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-sm text-[#8B877F]">
              Wrong email?
            </span>
          </div>
        </div>

        <Link
          to={role ? `/signup/${role}` : "/forgot-password"}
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
          Change Email Address
        </Link>
      </AuthCard>
    </AuthLayout>
  );
}
