import { motion } from "framer-motion";

export default function FeatureCard({ title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0}}
      viewport={{ once: true }}
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.4 }}
      className="py-32 bg-white rounded-xl shadow-md cursor-pointer"
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm opacity-70">{desc}</p>
    </motion.div>
  );
}