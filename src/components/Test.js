"use client";
import { motion } from "framer-motion";

const Card = ({ children }) => {
    const childDivs = Array.from({ length: 28 }, (_, i) => (
        <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className=" p-4 rounded-lg shadow-lg max-w-sm mx-auto border-[0.5px] border-white/20  bg-transparent backdrop-blur-[10px] mt-10"
        >
            {children}
        </motion.div>
    ));
    return <>{childDivs}</>;
};

export default Card;
