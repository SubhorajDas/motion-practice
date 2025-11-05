import { motion } from "framer-motion";
import CountUp from "./CountUp";

export default function StatCard({ number, label,unit }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center"
    >
      <span className="text-4xl font-bold"><CountUp to={number}/>{unit}</span>
      <span className="opacity-60 mt-2">{label}</span>
    </motion.div>
  );
}
