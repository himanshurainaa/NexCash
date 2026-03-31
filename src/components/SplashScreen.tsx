import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("INITIALIZING_SYSTEM");

  const statusMessages = [
    "INITIALIZING_SYSTEM",
    "ESTABLISHING_SECURE_LINK",
    "DECRYPTING_LEDGER",
    "MAPPING_LIQUIDITY_VECTORS",
    "SYNCING_NODES",
    "READY"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    const statusIndex = Math.min(
      Math.floor((progress / 100) * statusMessages.length),
      statusMessages.length - 1
    );
    setStatus(statusMessages[statusIndex]);
  }, [progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-brand-bg flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      {/* Scanline */}
      <div className="scanline pointer-events-none" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Logo */}
        <div className="w-20 h-20 logo-gradient rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(147,51,234,0.4)] mb-8">
          <div className="flex items-end gap-1 h-10">
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: "40%" }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-2 bg-white/40 rounded-t-sm" 
            />
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: "60%" }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-2 bg-white/60 rounded-t-sm" 
            />
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: "80%" }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="w-2 bg-white/80 rounded-t-sm" 
            />
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="w-2 bg-white rounded-t-sm" 
            />
          </div>
        </div>

        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-2xl font-bold tracking-[0.5em] text-white uppercase italic mb-2"
        >
          nexcash
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.8 }}
          className="text-[10px] font-mono text-brand-primary uppercase tracking-[0.3em] mb-12"
        >
          v3.1.2_STABLE
        </motion.div>

        {/* Progress Bar Container */}
        <div className="w-64 h-1 bg-brand-border rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute inset-y-0 left-0 bg-brand-primary shadow-[0_0_10px_rgba(16,185,129,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status Text */}
        <div className="mt-4 flex flex-col items-center gap-1">
          <div className="text-[9px] font-mono text-brand-primary uppercase tracking-widest h-4">
            {status}
          </div>
          <div className="text-[8px] font-mono text-brand-muted uppercase tracking-widest opacity-50">
            {progress}% COMPLETE
          </div>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-[8px] font-mono text-brand-muted opacity-20 uppercase tracking-widest">
        System_Boot_Sequence_Initiated<br />
        Kernel_Version_0.4.2<br />
        Secure_Enclave_Active
      </div>
      
      <div className="absolute bottom-10 right-10 text-[8px] font-mono text-brand-muted opacity-20 uppercase tracking-widest text-right">
        Encryption_AES_256<br />
        Node_Status_Connected<br />
        © 2026 NEXCASH_CORP
      </div>
    </motion.div>
  );
}
