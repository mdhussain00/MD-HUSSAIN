import { motion } from "motion/react";
import { Github, Linkedin, Globe, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full relative py-12 px-6 overflow-hidden mt-12">
      {/* Decorative Line */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-white tracking-widest uppercase">MD <span className="text-neon-blue">HUSSAIN</span></span>
          </div>
          <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">
            Engineering futuristic experiences since 2024
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-6">
            <a href="https://github.com/mdhussain00" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/mdhussain87" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-neon-blue transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://mdhussain8757.blogspot.com/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-neon-purple transition-colors">
              <Globe className="w-5 h-5" />
            </a>
          </div>
          <p className="text-slate-500 text-xs font-sans tracking-wide flex items-center gap-2">
            Designed & Developed with <Heart className="w-3 h-3 text-cyber-pink fill-cyber-pink" /> by MD HUSSAIN
          </p>
        </div>

        <div className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.2em]">
          &copy; {currentYear} ALL SYSTEMS NOMINAL
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-neon-blue/5 blur-[100px] rounded-full pointer-events-none" />
    </footer>
  );
}
