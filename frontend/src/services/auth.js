import api from "../lib/api";

export const register = (data) => api.post("/users/register/", data);

export const verifyOTP = (data) => api.post("/users/verify-email/", data);

export const login = (data) => api.post("/users/login/", data);

export const resendOTP = (data) => api.post("/users/resend-otp/", data);

export const getRefreshToken = (data) => api.post("/users/refresh/", data);

export const forgotPassword = (data) =>
  api.post("users/forgot-password/", data);

export const resetPassword = (data) => api.post("users/reset-password/", data);

export const verifyResetOTP = (data) =>
  api.post("users/verify-reset-otp/", data);

export const resendResetOTP = (data) =>
  api.post("users/resend-reset-otp/", data);

export const clientDashboard = () => api.get("users/client/dashboard/");

export const getCategories = () => api.get("jobs/categories/");

export const createJob = (data) => api.post("jobs/create-job/", data);

export const updateJob = (jobId, data) =>
  api.patch(`jobs/update-job/${jobId}/`, data);

export const getClientJobList = (params) =>
  api.get("jobs/client-job-list/", { params });

export const getUser = () => api.get("users/get-user/");

export const getJobDetails = (jobId) => api.get(`jobs/job-detail/${jobId}/`);

export const rejectBid = (bidId) => api.post(`bids/reject/${bidId}/`);

export const cancelJob = (jodId) => api.post(`jobs/cancel-job/${jodId}/`);

export const getClientContracts = (params) =>
  api.get("contracts/client-contracts/", { params });

export const getContractDetails = (contractId) =>
  api.get(`contracts/contract-detail/${contractId}/`);

export const createReview = (contractId, data) =>
  api.post(`reviews/create-review/${contractId}/`, data);

export const updateReview = (contractId, data) =>
  api.patch(`reviews/update-review/${contractId}/`, data);

export const cancelContract = (contractId) =>
  api.post(`contracts/cancel-contract/${contractId}/`);

export const requestRevision = (contractId, data) =>
  api.patch(`contracts/request-revision/${contractId}/`, data);

export const getClientPayments = (params) =>
  api.get("payments/client-payment/", { params });

export const getClientProfile = () => api.get("users/client-profile/");

export const updateClientProfile = (data) =>
  api.patch("users/client-profile/patch/", data);

export const deleteClientProfile = (data) =>
  api.delete("users/client-profile/delete/", { data });

export const updatePassword = (data) =>
  api.patch("users/update-password/", data);

export const freelancerDashboard = () => api.get("users/freelancer/dashboard/");

export const getFreelancerJobList = (params) =>
  api.get("jobs/freelancer-job-list/", { params });

export const getFreelancerJobDetails = (jobId) =>
  api.get(`jobs/freelancer-job-detail/${jobId}/`);

export const getFreelancerBidCredit = () => api.get("users/bid-credit/");

export const placeBid = (jobId, data) =>
  api.post(`bids/place-bid/${jobId}/`, data);

export const getFreelancerBidList = (params) =>
  api.get("bids/freelancer-bid-list/", { params });

export const withdrawBid = (data) => api.post("bids/withdraw/", data);

export const updateBid = (jobId, data) =>
  api.patch(`bids/place-bid/${jobId}/`, data);

export const getFreelancerContractList = (params) =>
  api.get("contracts/freelacer-contract-list/", { params });

export const getFreelancerBidDetails = (jobId) =>
  api.get(`bids/bid-details/${jobId}/`);

export const getFreelancerContractDetails = (contractId) =>
  api.get(`contracts/freelacer-contract-details/${contractId}/`);

export const getFreelancerPayment = (params) =>
  api.get("payments/freelancer-payment/", { params });

export const getFreelancerCreditHistory = (page) =>
  api.get(`users/credit-history/?page=${page}`);

export const getFreelancerProfile = () => api.get("users/freelancer-profile/");

export const updateFreelancerProfile = (data) =>
  api.patch("users/freelancer-profile/", data);

export const createPortfolio = (data) =>
  api.post("users/freelancer-portfolio/", data);

export const updatePortfolio = (portfolioId, data) =>
  api.patch(`users/freelancer-portfolio/${portfolioId}/`, data);

export const deletePortfolio = (portfolioId) =>
  api.delete(`users/freelancer-portfolio/${portfolioId}/`);

export const createSubmissions = (contractId, data) =>
  api.post(`contracts/submissions/${contractId}/create`, data);

export const updateSubmissions = (submissionId, data) =>
  api.patch(`contracts/submissions/${submissionId}/update`, data);

export const updateAvatar = (data) => api.patch("users/update-avatar/", data);

export const getConversations = () => api.get("chat/conversations/");

export const getMessages = (conversationId, cursor) =>
  api.get(`chat/messages/${conversationId}/`, {
    params: cursor ? { cursor } : {},
  });

export const sendMessage = (conversationId, formData) =>
  api.post(`chat/messages/${conversationId}/send/`, formData);

export const downloadAttachment = (attachmentId) =>
  api.get(`chat/attachments/${attachmentId}/download/`);

export const markMessagesRead = (conversationId) =>
  api.post(`chat/messages/${conversationId}/mark-read/`);

export const getFeaturedJobs = () => api.get("jobs/featured/");

export const getPlatformStats = () => api.get("users/stats/");

export const getTestimonials = () => api.get("reviews/testimonials/");

export const getJobs = (params) => api.get("jobs/jobs-list/", { params });

export const acceptBid = (bidId) => api.post(`bids/accept/${bidId}/`);

export const acceptSubmission = (submissionId) =>
  api.post(`contracts/submissions/${submissionId}/accept/`);

export const completePayoutSetup = () =>
  api.post("users/freelancer-profile/complete-payout-setup/");

export const purchaseCredits = (packageId) =>
  api.post("users/credits/purchase/", { package_id: packageId });