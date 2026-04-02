"use client";
import { motion } from "framer-motion";

export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1], // Figma-like easing
      }}
    >
      {children}
    </motion.div>
  );
}
