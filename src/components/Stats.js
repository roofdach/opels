"use client";
import { motion } from "framer-motion";
import Text from "@/components/Text";

const StatCard = ({ label, value, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="text-center"
    >
      <Text className="text-3xl md:text-4xl font-bold text-white mb-2">{value}</Text>
      <Text className="text-sm md:text-base text-gray-400">{label}</Text>
    </motion.div>
  );
};

const Stats = () => {
  return (
    <div className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trusted by Gamers Worldwide
          </h2>
          <Text className="text-lg text-gray-400">
            Join thousands of satisfied customers in our thriving gaming community
          </Text>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard label="Total Sales" value="1" index={0} />
          <StatCard label="Active Users" value="1" index={1} />
          <StatCard label="Rating" value="5/5" index={2} />
        </div>
      </div>
    </div>
  );
};

export default Stats;

