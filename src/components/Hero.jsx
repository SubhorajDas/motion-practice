import { motion } from "motion/react";
import CTA from "./CTA";
const stagger = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 ,transition: { duration: 0.6} },
}
export default function Hero() {
    return (
        <motion.div 
        initial="initial"
        animate="animate"
        className="text-white p-4"
        >
            <motion.h1
             variants={stagger}
             className="text-7xl font-bold mb-4 md:text-9xl"
             >Welcome to Our Website</motion.h1>
            <motion.p 
            variants={stagger}
            className="text-2xl mb-4 ml-4"
            >Your journey to excellence starts here.
            </motion.p>
            <CTA
            variants={stagger}
            />
        </motion.div>
    );
}