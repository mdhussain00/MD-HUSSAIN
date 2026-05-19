import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Terminal as TerminalIcon, DollarSign, ChevronRight } from "lucide-react";

const commands = [
  { cmd: "whoami", response: "MD HUSSAIN" },
  { cmd: "role", response: "Software Engineer / AI Enthusiast" },
  { cmd: "skills", response: "React, Python, AI, AWS, Java, C++, DSA" },
  { cmd: "location", response: "Darbhanga, Bihar, India" },
  { cmd: "passion", response: "Building AI-powered applications that solve real-world problems." },
  { cmd: "contact", response: "mdh336963@gmail.com | +91 8757609472" },
];

export default function Terminal() {
  const [output, setOutput] = useState<{ cmd: string; response: string; timestamp: string }[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentIdx < commands.length) {
      const timer = setTimeout(() => {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setOutput(prev => [...prev, { ...commands[currentIdx], timestamp }]);
        setCurrentIdx(prev => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentIdx]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <div className="w-full flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold font-sans text-white uppercase tracking-tighter"
        >
          Hacker <span className="text-neon-blue">Terminal</span>
        </motion.h2>
        <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">Direct interaction with core systems</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto w-full glass rounded-3xl overflow-hidden border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
      >
        <div className="bg-black/50 p-3 rounded font-mono text-[10px] h-10 flex items-center justify-between px-6 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-white/20" />
            <div className="w-2 h-2 rounded-full bg-white/20" />
            <div className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <p className="text-slate-500 font-bold uppercase tracking-widest leading-none">Terminal.exe</p>
        </div>

        <div 
          ref={terminalRef}
          className="p-8 h-[350px] overflow-y-auto font-mono text-[11px] md:text-xs selection:bg-neon-blue/30 scrollbar-hide bg-black/50"
        >
          <div className="text-neon-blue mb-4 opacity-70">
            [SYSTEM_INITIALIZED] - AUTH_SUCCESS
          </div>

          {output.map((line, i) => (
            <div key={i} className="mb-4 flex flex-col gap-1">
              <div className="flex items-start gap-2">
                <span className="text-neon-blue">$</span>
                <span className="text-white font-bold tracking-tight">{line.cmd}</span>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-slate-400 pl-4 py-1"
              >
                {line.response}
              </motion.div>
            </div>
          ))}

          {currentIdx < commands.length && (
            <div className="flex items-center gap-2">
              <span className="text-neon-blue font-bold">$</span>
              <span className="terminal-cursor"></span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
