import React from 'react';
import { motion } from 'framer-motion';

const Preloader: React.FC = () => {
  const text = "OUTDRIVN".split("");

  return (
    <motion.div 
      className="fixed inset-0 z-[10000] bg-[#0A0A0A] flex flex-col items-center justify-center"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 1, delay: 1.5, ease: [0.19, 1, 0.22, 1] }}
    >
      {/* MASSIVE BRUTALIST TEXT */}
      <div className="overflow-hidden">
        <motion.h1 className="text-[15vw] font-black leading-none tracking-tighter uppercase text-white flex">
          {text.map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>
      </div>

      {/* STATS BAR */}
      <div className="absolute bottom-10 px-10 w-full flex justify-between font-mono text-[10px] tracking-[0.3em] text-white/20">
        <span>STATUS: INITIALIZING_SYSTEM</span>
        <span>V.2026.03.20</span>
      </div>
    </motion.div>
  );
};

export default Preloader;