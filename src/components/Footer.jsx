import React from "react";
import { motion } from "framer-motion";

const Footer = ({ banner }) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        delay: 0.5,
        duration: 2,
        ease: "easeOut",
      }}
      className="bg-gradient-to-b from-[#f87452] to-[#fc7d54] py-6 text-center"
    >
      <div className="font-bold text-black leading-relaxed mb-4 space-y-1">
        <div className="text-3xl text-gray-900 font-bold">Sindh National Academy (Trust)</div>
        <div className="text-2xl text-gray-900 font-bold">400/B, Latifabad No.4,</div>
        <div className="text-2xl text-gray-900 font-bold">Hyderabad, Sindh, Pakistan</div>
      </div>
      {banner}
    </motion.section>
  );
};

export default Footer;
