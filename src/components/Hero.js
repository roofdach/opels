"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const Hero = ({ onExploreClick, onLearnMoreClick }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mx-auto"
      >
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Dominate the game with{" "}
          <span className="bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Echo
          </span>
          .
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 mb-8 max-w-2xl mx-auto leading-relaxed">
          Your trusted reseller for premium gaming clients and cheats. 
          We offer the best selection of utility clients across multiple games with instant delivery and 24/7 support.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <motion.button
            onClick={onExploreClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center gap-2 hover:bg-zinc-200"
          >
            <span>Purchase</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>
          <motion.button
            onClick={onLearnMoreClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-white border border-zinc-700 font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:border-zinc-600 hover:bg-zinc-900/50"
          >
            Learn more
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
