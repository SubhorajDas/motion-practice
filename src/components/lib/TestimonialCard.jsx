import { motion } from "framer-motion";

export default function TestimonialCard({ name, text, img }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4 }}
      className="p-6 bg-white rounded-xl shadow-md cursor-pointer flex flex-col"
    >
      <div className="flex items-center mb-4 gap-3">
        <motion.img
            whileHover={{scale:1.05,rotate:1}}
          src={img}
          className="w-10 h-10 rounded-full object-cover"
          alt={name}
        />
        <span className="font-semibold text-black">{name}</span>
      </div>

      <p className="text-sm opacity-80">"{text}"</p>
    </motion.div>
  );
}
