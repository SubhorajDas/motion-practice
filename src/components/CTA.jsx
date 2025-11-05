import { motion, scale } from "motion/react";

export default function CTA({variants}) {
    return (
        <motion.button 
        variants={variants}
        whileHover={{scale:1.05}}
        whileTap={{scale:0.95}}
        className="cursor-pointer m-4 mt-10 rounded-lg px-24 py-6 text-black bg-white ">
            Join Now
        </motion.button>
    );
}