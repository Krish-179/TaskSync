import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  getClientProfile,
  updateClientProfile,
  deleteClientProfile,
  updatePassword,
  updateAvatar,
} from "../../services/auth";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";
import DeleteAccountModal from "../../components/client/DeleteAccountModal";
import ClientSidebar from "../../components/client/Sidebar";
import clearAuthStoarge from "../../helper/clearAuthStorage";

import ProfileHeader from "../../components/client/ProfileHeader";
import ProfileInfoCard from "../../components/client/ProfileInfoCard";
import CompanyInfoCard from "../../components/client/CompanyInfoCard";
import SecurityCard from "../../components/client/SecurityCard";
import DangerZoneCard from "../../components/client/DangerZoneCard";
import PageLoader from "../../components/extras/PageLoader";
import { replace, useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingCompany, setSavingCompany] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    avatar: null,
    email: "",
  });

  const [company, setCompany] = useState({
    companyName: "",
    jobsPosted: 0,
    rating: 0,
    reviews: 0,
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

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

  const fetchProfile = async () => {
    try {
      const response = await getClientProfile();
      const data = response.data;

      setProfile({
        firstName: data.first_name,
        lastName: data.last_name,
        avatar: data.avatar_url,
        email: data.email,
      });

      setCompany({
        companyName: data.company_name,
        jobsPosted: data.jobs_posted_count,
        rating: data.rating_avg,
        reviews: data.rating_count,
      });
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

  const handleProfileChange = (field, value) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCompanyChange = (field, value) => {
    setCompany((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSecurityChange = (field, value) => {
    setSecurity((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <ClientSidebar active="profile" />

      <main className="min-h-screen p-5 pb-8 lg:ml-72 lg:p-8">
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
          >
            {/* Header */}

            <div>
              <h1 className="text-3xl font-bold text-[#14171A]">Profile</h1>

              <p className="mt-2 text-[#8B877F]">
                Manage your personal information and account settings.
              </p>
            </div>

            {/* Profile Header */}

            <div className="mt-8">
              <ProfileHeader
                loading={avatarLoading}
                user={{
                  name: `${profile.firstName} ${profile.lastName}`,
                  email: profile.email,
                  avatar: profile.avatar,
                }}
                onAvatarChange={handleAvatarChange}
              />
            </div>

            {/* Personal Information */}

            <div className="mt-6">
              <ProfileInfoCard
                profile={profile}
                loading={savingProfile}
                onChange={handleProfileChange}
                onSave={async () => {
                  try {
                    setSavingProfile(true);
                    await updateClientProfile({
                      first_name: profile.firstName,
                      last_name: profile.lastName,
                    });

                    showToast(
                      "success",
                      "Profile Updated",
                      "Your profile has been updated successfully.",
                    );
                  } catch (error) {
                    const { title, message } = getErrorMessage(error);
                    showToast("error", title, message);
                  } finally {
                    setSavingProfile(false);
                  }
                }}
              />
            </div>

            {/* Company Information */}

            <div className="mt-6">
              <CompanyInfoCard
                company={company}
                loading={savingCompany}
                onChange={handleCompanyChange}
                onSave={async () => {
                  try {
                    setSavingCompany(true);
                    await updateClientProfile({
                      company_name: company.companyName,
                    });

                    showToast(
                      "success",
                      "Profile Updated",
                      "Your profile has been updated successfully.",
                    );
                  } catch (error) {
                    const { title, message } = getErrorMessage(error);
                    showToast("error", title, message);
                  } finally {
                    setSavingCompany(false);
                  }
                }}
              />
            </div>

            {/* Security */}

            <div className="mt-6">
              <SecurityCard
                form={security}
                loading={changingPassword}
                onChange={handleSecurityChange}
                onSave={async () => {
                  try {
                    setChangingPassword(true);
                    if (security.newPassword !== security.confirmPassword) {
                      showToast(
                        "error",
                        "Passwords do not match",
                        "Please enter the same password in both fields.",
                      );
                      return;
                    }

                    await updatePassword({
                      current_password: security.currentPassword,
                      new_password: security.newPassword,
                    });

                    setSecurity({
                      currentPassword: "",
                      confirmPassword: "",
                      newPassword: "",
                    });
                    showToast(
                      "success",
                      "Password updated",
                      "Your profile has been updated successfully.",
                    );
                  } catch (error) {
                    const { title, message } = getErrorMessage(error);
                    showToast("error", title, message);
                  } finally {
                    setChangingPassword(false);
                  }
                }}
              />
            </div>

            {/* Danger Zone */}

            <div className="mt-6">
              <DangerZoneCard onDelete={() => setShowDeleteModal(true)} />
            </div>
          </motion.div>
        )}
      </main>
      <DeleteAccountModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        loading={deletingAccount}
        onDelete={async (confirmPassword) => {
          try {
            setDeletingAccount(true);

            await deleteClientProfile({
              password: confirmPassword,
            });

            clearAuthStoarge();
            navigate("/", { replace: true });
            showToast(
              "success",
              "Account deleted",
              "Your account has been deleted successfully.",
            );
          } catch (error) {
            const { title, message } = getErrorMessage(error);
            showToast("error", title, message);
          } finally {
            setShowDeleteModal(false);
            setDeletingAccount(false);
          }
        }}
      />
    </div>
  );
}
