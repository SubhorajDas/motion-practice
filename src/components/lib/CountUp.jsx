import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";

export default function CountUp({ from = 0, to }) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.floor(latest));
  const [display, setDisplay] = useState(from);

  const ref = useRef(null);
  const inView = useInView(ref, { once: true }); // triggers only once

  useEffect(() => {
    if (!inView) return;

    const controls = animate(count, to, {
      duration: 1.5,
      ease: "easeOut",
    });

    return controls.stop;
  }, [inView]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      setDisplay(latest);
    });
    return unsubscribe;
  }, []);

  return (
    <motion.span ref={ref}>
      {display}
    </motion.span>
  );
}