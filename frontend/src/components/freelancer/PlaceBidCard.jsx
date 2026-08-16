import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  getFreelancerBidCredit,
  placeBid,
  withdrawBid,
  getFreelancerBidDetails,
  updateBid,
} from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";
import { useToast } from "../../context/ToastContext";
import WithdrawProposalModal from "./WithdrawProposalModal";

export default function PlaceBidCard({ job, onBidPlace }) {
  const [submitting, setSubmitting] = useState(false);
  const [bid, setBid] = useState(0);
  const [amount, setAmount] = useState("");
  const [delivery, setDelivery] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const { showToast } = useToast();
  const [bidId, setBidId] = useState();
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [hasBid, setHasBid] = useState(false);
  const fetchBid = async () => {
    try {
      const response = await getFreelancerBidCredit();
      setBid(response.data.bid_credits);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    }
  };
  useEffect(() => {
    fetchBid();
  }, []);

  useEffect(() => {
    const fetchBidDetails = async () => {
      try {
        const { data } = await getFreelancerBidDetails(job.id);

        setBidId(data.id);
        setAmount(data.price);
        setDelivery(data.delivery_date);
        setCoverLetter(data.pitch);
        setHasBid(true);
      } catch (error) {
        if (error.response?.status === 404) {
          setHasBid(false);
          return;
        }

        const { title, message } = getErrorMessage(error);
        showToast("error", title, message);
      }
    };

    fetchBidDetails();
  }, [job.id]);

  const handleUpdateBid = async () => {
    try {
      await updateBid(job.id, {
        price: amount,
        delivery_date: delivery,
        proposal: coverLetter,
      });

      showToast(
        "success",
        "Bid updated",
        "Your proposal has been updated successfully.",
      );

      fetchBid();
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    }
  };

  const handlePlaceBid = async () => {
    if (!amount || !delivery || !coverLetter.trim()) {
      showToast("error", "Missing Information", "Please fill in all fields.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await placeBid(job.id, {
        price: amount,
        delivery_date: delivery,
        proposal: coverLetter,
      });

      showToast(
        "success",
        "Bid placed",
        "Your proposal has been submitted successfully.",
      );

      onBidPlace?.();
      fetchBid();
      setAmount("");
      setDelivery("");
      setCoverLetter("");
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        flex
        h-full
        flex-col
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-7
        shadow-sm
      "
    >
      {/* Header */}

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">
          Place Your Bid
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Submit a professional proposal to stand out from other freelancers.
        </p>
      </div>

      {/* Budget */}

      <div className="mt-8 rounded-2xl bg-[#F6F4F0] p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-[#8B877F]">
          Client Budget
        </p>

        <p className="mt-2 text-2xl font-bold text-[#14171A]">
          ₹{Number(job.budgetMin).toLocaleString()} – ₹
          {Number(job.budgetMax).toLocaleString()}
        </p>
      </div>

      {/* Inputs */}

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-[#14171A]">
            Your Bid
          </label>

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="22000"
            className="
              w-full
              rounded-xl
              border
              border-[#E9E5DD]
              px-4
              py-3
              outline-none
              transition
              focus:border-[#14171A]
            "
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#14171A]">
            Delivery Date
          </label>

          <input
            type="date"
            value={delivery}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDelivery(e.target.value)}
            className="
              w-full
              rounded-xl
              border
              border-[#E9E5DD]
              bg-white
              px-4
              py-3
              outline-none
              transition
              focus:border-[#14171A]
            "
          />
        </div>
      </div>

      {/* Cover Letter */}

      <div className="mt-6 flex-1">
        <label className="mb-2 block text-sm font-medium text-[#14171A]">
          Cover Letter
        </label>

        <textarea
          rows={7}
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          placeholder="Briefly introduce yourself, explain your experience, and describe how you'll successfully complete this project..."
          className="
            h-full
            min-h-[180px]
            w-full
            resize-none
            rounded-2xl
            border
            border-[#E9E5DD]
            px-4
            py-3
            leading-7
            outline-none
            transition
            focus:border-[#14171A]
          "
        />
      </div>

      {/* Footer */}

      {!hasBid ? (
        <div className="mt-8 flex items-center justify-between pt-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-[#8B877F]">
              Bid Credits
            </p>

            <p className="mt-1 font-semibold text-[#14171A]">{bid} Available</p>
            <p className="mt-1 text-sm text-[#8B877F]">
              Submitting this bid will deduct{" "}
              <span className="font-semibold text-[#14171A]">1 credit</span>{" "}
              from your balance.
            </p>
          </div>
          <button
            disabled={submitting}
            onClick={handlePlaceBid}
            className="
            rounded-xl
            bg-[#14171A]
            px-7
            py-3
            text-sm
            font-medium
            text-white
            transition-all
            hover:-translate-y-0.5
            hover:bg-[#25292D]
            hover:shadow-lg
            active:translate-y-0
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
          >
            {submitting ? "Placing..." : "Place Bid"}
          </button>
        </div>
      ) : (
        <div className="mt-8 flex items-center justify-between pt-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-[#8B877F]">
              Proposal Status
            </p>

            <p className="mt-1 font-semibold text-[#14171A]">
              Submitted Successfully
            </p>

            <p className="mt-1 text-sm text-[#8B877F]">
              You can still update or withdraw your proposal.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={(e) => {
                e.preventDefault();
                setWithdrawOpen(true);
              }}
              className="
            rounded-xl
            border
            border-red-200
            px-6
            py-3
            font-medium
            text-red-600
            transition
            hover:bg-red-50
          "
            >
              Withdraw
            </button>

            <button
              onClick={handleUpdateBid}
              className="
            rounded-xl
            bg-[#14171A]
            px-6
            py-3
            font-medium
            text-white
            transition
            hover:bg-[#25292D]
          "
            >
              Update Proposal
            </button>
          </div>
        </div>
      )}
      <WithdrawProposalModal
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
        onWithdraw={async () => {
          try {
            const data = { bid_id: bidId };
            await withdrawBid(data);

            showToast(
              "success",
              "Bid withdrawn",
              "Your proposal has been withdrawn successfully.",
            );

            fetchBid();

            setWithdrawOpen(false);
            setHasBid(false);
            setBidId(null);
            setAmount("");
            setDelivery("");
            setCoverLetter("");
          } catch (error) {
            const { title, message } = getErrorMessage(error);
            showToast("error", title, message);
          }
        }}
      />
    </motion.div>
  );
}
