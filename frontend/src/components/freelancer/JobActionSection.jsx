import { motion } from "framer-motion";
import ClientCard from "./ClientCard";
import PlaceBidCard from "./PlaceBidCard";

export default function JobActionSection({ job, client,onBidPlace }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]"
    >
      <ClientCard client={client} />

      <PlaceBidCard job={job} onBidPlace={onBidPlace} />
    </motion.section>
  );
}
