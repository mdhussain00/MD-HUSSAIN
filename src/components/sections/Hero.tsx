import { motion } from "motion/react";
import ProfileImage from "../ui/ProfileImage";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";

export default function Hero() {
  const [text] = useTypewriter({
    words: [
      "Software Engineer",
      "AI Developer",
      "Full Stack Developer",
      "Problem Solver",
    ],
    loop: 0,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 1500,
  });

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-neon-blue font-mono tracking-[0.4em] uppercase text-xs font-bold"
            >
              &gt; GREETINGS_USER // System Ready
            </motion.h2>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-tight"
            >
              MD <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple relative">
                HUSSAIN
              </span>
            </motion.h1>
            <div className="h-10 text-xl md:text-2xl font-mono text-slate-400 flex items-center">
              <span>{text}</span>
              <Cursor cursorColor="#00f0ff" />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-slate-400 text-lg max-w-xl leading-relaxed font-sans font-medium"
          >
            Building scalable software solutions and AI-powered applications 
            with precision and modern engineering principles.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4 mt-4"
          >
            <button 
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-all flex items-center gap-2 group"
              id="view-archive-btn"
            >
              View Archive
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3 bg-transparent border border-white/20 text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white/5 transition-all"
              id="download-cv-btn"
            >
              Download CV
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-6 mt-8"
          >
            {[
              { icon: Github, href: "https://github.com/mdhussain00" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/mdhussain87" },
              { icon: Mail, href: "mailto:mdh336963@gmail.com" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-neon-blue hover:scale-110 transition-all"
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex items-center justify-center p-12"
        >
          {/* Main Profile Image Container */}
          <div className="relative animate-floating">
            <ProfileImage size="xl" />

            {/* Rotating Icons */}
            <OrbitIcon icon="React" delay={0} />
            <OrbitIcon icon="Python" delay={5} />
            <OrbitIcon icon="AI" delay={10} />
            <OrbitIcon icon="JS" delay={15} />
          </div>
          
          {/* Background aura */}
          <div className="absolute inset-0 bg-neon-blue/5 rounded-full blur-[100px] -z-10" />
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-neon-blue to-transparent" />
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll Down</span>
      </motion.div>
    </div>
  );
}

function OrbitIcon({ icon, delay }: { icon: string, delay: number }) {
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 w-10 h-10 -ml-5 -mt-5 flex items-center justify-center rounded-full glass border-neon-blue/30 text-[10px] font-bold text-neon-blue shadow-[0_0_10px_rgba(0,242,255,0.3)] orbiting-icon"
      style={{ animationDelay: `-${delay}s` }}
    >
      {icon}
    </motion.div>
  );
}
