import { motion } from "motion/react";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
    >
      <div className="relative flex items-center justify-center w-32 h-32">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-4 border-t-neon-blue border-r-transparent border-b-neon-purple border-l-transparent rounded-full shadow-[0_0_20px_rgba(0,242,255,0.5)]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 border-2 border-t-transparent border-r-cyber-pink border-b-transparent border-l-neon-blue rounded-full opacity-50"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white font-mono text-xl font-bold tracking-widest text-glow"
        >
          MH
        </motion.div>
      </div>
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <h1 className="text-3xl font-bold font-sans tracking-[0.2em] text-white uppercase mb-2">
          MD HUSSAIN
        </h1>
        <p className="text-neon-blue font-mono text-sm tracking-widest opacity-80">
          INITIALIZING AI SYSTEMS...
        </p>
      </motion.div>
      
      <div className="absolute bottom-10 left-0 w-full px-10">
        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.3 }}
            className="h-full bg-gradient-to-r from-neon-blue to-neon-purple"
          />
        </div>
      </div>
    </motion.div>
  );
}
