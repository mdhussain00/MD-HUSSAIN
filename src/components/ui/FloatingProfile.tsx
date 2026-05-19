import { motion } from "motion/react";
import ProfileImage from "./ProfileImage";

export default function FloatingProfile() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed bottom-10 right-10 z-[70] group cursor-pointer hidden lg:block"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <div className="relative animate-floating">
        <ProfileImage size="sm" className="w-16 h-16" />
        
        {/* Status Indicator */}
        <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-black z-20 shadow-lg">
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-70" />
        </div>
      </div>
    </motion.div>
  );
}
