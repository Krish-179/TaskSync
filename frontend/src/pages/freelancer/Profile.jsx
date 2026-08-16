import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  getFreelancerProfile,
  updateFreelancerProfile,
  updatePortfolio,
  createPortfolio,
  deletePortfolio,
  updatePassword,
  updateAvatar,
} from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";
import FreelancerSidebar from "../../components/freelancer/Sidebar";
import PageLoader from "../../components/extras/PageLoader";
import ProfileHeader from "../../components/freelancer/ProfileHeader";
import BasicInfoCard from "../../components/freelancer/BasicInfoCard";
import AboutCard from "../../components/freelancer/AboutCard";
import SkillsCard from "../../components/freelancer/SkillsCard";
import PortfolioCard from "../../components/freelancer/PortfolioCard";
import StripeStatusCard from "../../components/freelancer/StripeStatusCard";
import AddPortfolioModal from "../../components/freelancer/AddPortfolioModal";
import PasswordCard from "../../components/freelancer/PasswordCard";
import { useToast } from "../../context/ToastContext";

export default function Profile() {
  const { showToast } = useToast();
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [portfolioSubmitting, setPortfolioSubmitting] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    avatarUrl: null,
  });

  const [profile, setProfile] = useState({
    rating_avg: 0,
    rating_count: 0,
    completed_jobs_count: 0,
    stripe_onboarding_complete: false,
  });

  const [bio, setBio] = useState("");

  const [skills, setSkills] = useState([]);

  const [portfolio, setPortfolio] = useState([]);
  const [avatarLoading, setAvatarLoading] = useState(false);

  const handlePortfolioDelete = async (portfolioId) => {
    await deletePortfolio(portfolioId);
    showToast(
      "success",
      "Portfolio deleted",
      "Your portfolio project has been removed successfully.",
    );
  };

  const handleAvatarChange = async (file) => {
    try {
      setAvatarLoading(true);
      const formData = new FormData();
      formData.append("avatar", file);

      const { data } = await updateAvatar(formData);

      fetchProfile();

      showToast(
        "success",
        "Avatar updated",
        "Your profile picture has been updated.",
      );
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setAvatarLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      setSaving(true);

      const payload = {
        first_name: user.firstName,
        last_name: user.lastName,
        bio,
        skills,
      };

      const { data } = await updateFreelancerProfile(payload);

      setUser({
        firstName: data.first_name,
        lastName: data.last_name,
        email: data.email,
        avatarUrl: data.avatar_url,
      });

      setBio(data.bio || "");
      setSkills(data.skills || []);

      showToast(
        "success",
        "Profile updated",
        "Your profile has been updated successfully.",
      );
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setSaving(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const { data } = await getFreelancerProfile();

      setUser({
        firstName: data.first_name,
        lastName: data.last_name,
        email: data.email,
        avatarUrl: data.avatar_url,
      });

      setProfile({
        rating_avg: data.rating_avg,
        rating_count: data.rating_count,
        completed_jobs_count: data.completed_jobs_count,
        stripe_onboarding_complete: data.stripe_onboarding_complete,
      });

      setBio(data.bio || "");
      setSkills(data.skills || []);
      setPortfolio(data.portfolio_items || []);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handlePasswordChange = (e) => {
    setPassword((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <FreelancerSidebar active="profile" />

      <main className="p-5 lg:ml-72 lg:p-8">
        {loading ? (
          <PageLoader />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="mx-auto max-w-7xl space-y-6"
          >
            {/* Page Header */}

            <div>
              <h1 className="text-3xl font-bold text-[#14171A]">Profile</h1>

              <p className="mt-2 text-[#6E7378]">
                Manage your freelancer profile and portfolio.
              </p>
            </div>

            {/* Profile Header */}

            <ProfileHeader
              user={user}
              loading={avatarLoading}
              profile={profile}
              onChangeAvatar={handleAvatarChange}
            />

            {/* Information */}

            <div className="grid gap-6 xl:grid-cols-2">
              <BasicInfoCard
                form={user}
                onChange={handleChange}
                loading={saving}
                onSave={handleSaveProfile}
              />

              <AboutCard
                bio={bio}
                onChange={(e) => setBio(e.target.value)}
                loading={saving}
                onSave={handleSaveProfile}
              />

              <SkillsCard
                skills={skills}
                setSkills={setSkills}
                loading={saving}
                onSave={handleSaveProfile}
              />

              <StripeStatusCard
                onboardingComplete={profile.stripe_onboarding_complete}
                onSetup={fetchProfile}
              />
            </div>

            {/* Portfolio */}

            <PortfolioCard
              portfolio={portfolio}
              onAdd={() => {
                setEditingProject(null);
                setShowPortfolioModal(true);
              }}
              onEdit={(project) => {
                setEditingProject(project);
                setShowPortfolioModal(true);
              }}
              onDelete={(id) => {
                handlePortfolioDelete(id);

                setPortfolio((prev) => prev.filter((item) => item.id !== id));
              }}
            />
            <PasswordCard
              values={password}
              loading={changingPassword}
              onChange={handlePasswordChange}
              onSubmit={async () => {
                try {
                  setChangingPassword(true);

                  const data = {
                    current_password: password.current,
                    new_password: password.new,
                  };

                  await updatePassword(data);

                  showToast(
                    "success",
                    "Password changed",
                    "Your password has been updated successfully.",
                  );

                  setPassword({
                    current: "",
                    new: "",
                    confirm: "",
                  });

                  setChangingPassword(false);
                } catch (error) {
                  const { title, message } = getErrorMessage(error);
                  showToast("error", title, message);
                }
              }}
            />
          </motion.div>
        )}
      </main>
      <AddPortfolioModal
        project={editingProject}
        open={showPortfolioModal}
        loading={portfolioSubmitting}
        onClose={() => setShowPortfolioModal(false)}
        onSubmit={async (project) => {
          try {
            setPortfolioSubmitting(true);

            const formData = new FormData();

            formData.append("title", project.title);
            formData.append("description", project.description);
            formData.append("project_url", project.projectUrl);

            project.files.forEach((file) => {
              formData.append("files", file);
            });

            project.deletedFileIds.forEach((id) => {
              formData.append("remove_files", id);
            });

            if (project.id) {
              const { data } = await updatePortfolio(project.id, formData);

              showToast(
                "success",
                "Portfolio updated",
                "Your changes have been saved successfully.",
              );

              setPortfolio((prev) =>
                prev.map((item) => (item.id === data.id ? data : item)),
              );
            } else {
              const { data } = await createPortfolio(formData);

              showToast(
                "success",
                "Portfolio added",
                "Your portfolio project has been added successfully.",
              );

              setPortfolio((prev) => [...prev, data]);
            }

            setPortfolioSubmitting(false);
            setShowPortfolioModal(false);
          } catch (error) {
            console.log(error);
            const { title, message } = getErrorMessage(error);
            showToast("error", title, message);
          }
        }}
      />
    </div>
  );
}
