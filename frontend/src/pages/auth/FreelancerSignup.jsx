import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, X, Gift } from "lucide-react";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";
import { register } from "../../services/auth";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import AuthButton from "../../components/auth/AuthButton";

export default function FreelancerSignup() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    bio: "",
    password: "",
    confirm_password: "",
  });

  const [skill, setSkill] = useState("");
  const [skills, setSkills] = useState([]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const addSkill = () => {
    const value = skill.trim();

    if (!value) return;

    if (skills.includes(value)) return;

    setSkills([...skills, value]);

    setSkill("");
  };

  const removeSkill = (value) => {
    setSkills(skills.filter((item) => item !== value));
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
        skills: skills,
        bio: form.bio,
        password: form.password,
        role: "freelancer",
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
      console.log(error.response?.data);
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout type="signup" role="freelancer">
      <AuthCard className="max-w-xl">
        <span className="inline-flex items-center rounded-full bg-[#FFF5EF] px-3 py-1 text-xs font-semibold tracking-wider text-[#B5754A]">
          💻 FREELANCER ACCOUNT
        </span>

        <h1 className="mt-4 text-3xl font-bold text-[#14171A]">
          Create your account
        </h1>

        <p className="mt-2 text-[#8B877F]">
          Find projects, collaborate with clients and get paid securely.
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
            label="Email Address"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />

          <div>
            <label className="mb-2 block font-medium text-[#14171A]">Bio</label>

            <textarea
              rows={4}
              name="bio"
              value={form.bio}
              onChange={handleChange}
              placeholder="Tell clients about yourself..."
              className="
                w-full
                resize-none
                rounded-xl
                border
                border-[#E9E5DD]
                px-4
                py-3
                outline-none
                transition
                focus:border-[#B5754A]
              "
            />
          </div>
          {/* Skills */}

          <div>
            <label className="mb-2 block font-medium text-[#14171A]">
              Skills
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="React, Django..."
                className="
                  flex-1
                  rounded-xl
                  border
                  border-[#E9E5DD]
                  px-4
                  py-3
                  outline-none
                  transition
                  focus:border-[#B5754A]
                "
              />

              <button
                type="button"
                onClick={addSkill}
                className="
                  h-12
                  rounded-xl
                  bg-[#14171A]
                  text-white
                  transition
                  hover:bg-[#22262A]
                  sm:w-12
                  w-full
                  flex
                  items-center
                  justify-center
                "
              >
                <Plus size={18} />

                <span className="ml-2 sm:hidden">Add Skill</span>
              </button>
            </div>

            {skills.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => removeSkill(item)}
                    className="
                      flex
                      items-center
                      gap-2
                      rounded-full
                      bg-[#F6F4F0]
                      px-4
                      py-2
                      text-sm
                      text-[#14171A]
                      transition
                      hover:bg-[#ECE7DD]
                    "
                  >
                    {item}

                    <X size={14} />
                  </button>
                ))}
              </div>
            )}
          </div>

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

          {/* Welcome Bonus */}

          <div
            className="
              rounded-2xl
              border
              border-[#E9E5DD]
              bg-[#FFF7F1]
              p-5
            "
          >
            <div className="flex items-start gap-4">
              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#B5754A]/10
                  flex
                  shrink-0
                "
              >
                <Gift size={22} className="text-[#B5754A]" />
              </div>

              <div>
                <h3 className="font-semibold text-[#14171A]">Welcome Bonus</h3>

                <p className="mt-2 text-sm leading-6 text-[#6E7378]">
                  Verify your email and receive
                  <span className="font-semibold text-[#B5754A]">
                    {" "}
                    5 FREE Bid Credit{" "}
                  </span>
                  to submit your first proposal.
                </p>
              </div>
            </div>
          </div>

          <AuthButton className="mt-8" loading={loading}>
            Create Freelancer Account
          </AuthButton>
        </form>

        <div className="mt-8 border-t border-[#E9E5DD] pt-6">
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
