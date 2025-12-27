"use client";
import { motion } from "framer-motion";

/**
 * Animated card component with fade-in and slide-up animation
 */
const Card = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-4 rounded-lg shadow-lg max-w-sm mx-auto border-px border-white/20 bg-transparent backdrop-blur-[10px] mt-10"
    >
      {children}
    </motion.div>
  );
};

export default Card;
