import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  getFreelancerCreditHistory,
  getFreelancerBidCredit,
  purchaseCredits,
} from "../../services/auth";
import { useToast } from "../../context/ToastContext";
import FreelancerSidebar from "../../components/freelancer/Sidebar";

import CreditSummary from "../../components/freelancer/CreditSummary";
import CreditPlanCard from "../../components/freelancer/CreditPlanCard";
import CreditHistoryCard from "../../components/freelancer/CreditHistoryCard";
import PageLoader from "../../components/extras/PageLoader";
import Pagination from "../../components/extras/Pagination";
import getErrorMessage from "../../helper/getErrorMessage";

export default function Credits() {
  const { showToast } = useToast();

  const [balance, setBalance] = useState(0);
  const [packages, setPackages] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [page, setPage] = useState(1);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);

  const [loading, setLoading] = useState(true);

  const [purchasingId, setPurchasingId] = useState(null);

  const handleBuyCredits = async (pkg) => {
    setPurchasingId(pkg.id);
    try {
      const response = await purchaseCredits(pkg.id);
      setBalance(response.data.balance);
      showToast(
        "success",
        "Credits added",
        `${response.data.credits_added} credits added to your balance.`,
      );
      fetchCredits(page);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setPurchasingId(null);
    }
  };

  const fetchCredits = async (pageNumber = 1) => {
    try {
      const [walletRes, historyRes] = await Promise.all([
        getFreelancerBidCredit(),
        getFreelancerCreditHistory(pageNumber),
      ]);

      setBalance(walletRes.data.bid_credits);

      setPackages(historyRes.data.results.packages);

      setTransactions(historyRes.data.results.transactions);

      setNext(historyRes.data.next);

      setPrevious(historyRes.data.previous);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCredits(page);
  }, [page]);

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <FreelancerSidebar active="credits" />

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
            className="mx-auto max-w-7xl space-y-8"
          >
            {/* Header */}

            <div>
              <h1 className="text-3xl font-bold text-[#14171A]">Credits</h1>

              <p className="mt-2 text-[#6E7378]">
                Manage your available credits and purchase more whenever needed.
              </p>
            </div>

            {/* Summary */}

            <CreditSummary balance={balance} />

            {/* Packages */}

            <section>
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-[#14171A]">
                  Available Packages
                </h2>

                <p className="mt-2 text-[#8B877F]">
                  Purchase credits securely using Stripe.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {packages.map((pkg) => (
                  <CreditPlanCard
                    key={pkg.id}
                    pkg={pkg}
                    onBuy={handleBuyCredits}
                    loading={purchasingId === pkg.id}
                  />
                ))}
              </div>
            </section>

            {/* History */}

            <section>
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-[#14171A]">
                  Recent Transactions
                </h2>

                <p className="mt-2 text-[#8B877F]">
                  Review your latest credit purchases, spending, and refunds.
                </p>
              </div>

              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <CreditHistoryCard
                    key={transaction.id}
                    transaction={transaction}
                  />
                ))}
              </div>
            </section>
          </motion.div>
        )}
      </main>
    </div>
  );
}
