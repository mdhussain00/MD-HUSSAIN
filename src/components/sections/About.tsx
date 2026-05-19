import { motion } from "motion/react";
import ProfileImage from "../ui/ProfileImage";
import CountUp from "react-countup";
import { User, GraduationCap, Code, Rocket, Brain, Search } from "lucide-react";

const stats = [
  { label: "Projects Completed", value: 10, suffix: "+" },
  { label: "Technologies", value: 15, suffix: "+" },
  { label: "Coding Hours", value: 100, suffix: "+" },
  { label: "AI Apps Built", value: 5, suffix: "+" },
];

export default function About() {
  return (
    <div className="w-full flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold font-sans text-white uppercase tracking-tighter"
        >
          About <span className="text-neon-blue">Me</span>
        </motion.h2>
        <div className="w-20 h-1 bg-neon-blue rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <div className="glass p-8 rounded-2xl relative overflow-hidden group mb-6">
            <div className="absolute top-0 left-0 w-1 h-full bg-neon-blue" />
            <div className="flex items-center gap-6 mb-6">
              <ProfileImage size="md" showEffects={false} className="shrink-0" />
              <div>
                <User className="w-8 h-8 text-neon-blue mb-1 opacity-50" />
                <h3 className="text-xl font-bold text-white tracking-tight">Engineering Identity</h3>
                <div className="w-full h-0.5 bg-gradient-to-r from-neon-blue to-transparent mt-1" />
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              I have completed my Diploma in <span className="text-white">Computer Science & Engineering</span> with a deep passion for 
              building intelligent systems. My journey is driven by logical thinking, 
              tireless debugging, and a commitment to modern web development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AboutCard
              icon={Brain}
              title="AI Development"
              desc="Passionate about integrating large language models and computer vision."
            />
            <AboutCard
              icon={Code}
              title="Full Stack"
              desc="Experienced in React, Node.js, and scaling backend architectures."
            />
            <AboutCard
              icon={Search}
              title="Problem Solving"
              desc="Strong analytical skills applied to complex algorithmic challenges."
            />
            <AboutCard
              icon={Rocket}
              title="Logical Thinking"
              desc="Developing apps with efficient logic and optimized performance."
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <div className="glass p-8 rounded-2xl relative">
            <GraduationCap className="w-12 h-12 text-neon-purple mb-4 opacity-50" />
            <h3 className="text-2xl font-bold text-white mb-2">Education Background</h3>
            <p className="text-neon-blue font-mono text-sm mb-4">DIPLOMA IN CS & ENGINEERING</p>
            <p className="text-slate-400">
              My technical foundation is built on years of studying core computer science
              principles, from Data Structures and Algorithms to Operating Systems 
              and Cloud Computing.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
             {stats.map((stat, i) => (
               <div key={i} className="glass-dark p-6 rounded-2xl border-white/5 flex flex-col items-center justify-center text-center hover:border-neon-blue/30 transition-all">
                 <span className="text-3xl font-extrabold text-neon-blue font-mono">
                   <CountUp end={stat.value} duration={3} enableScrollSpy />
                   {stat.suffix}
                 </span>
                 <span className="text-xs text-slate-500 uppercase tracking-widest mt-2">
                   {stat.label}
                 </span>
               </div>
             ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function AboutCard({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="glass-dark p-6 rounded-2xl border-white/5 hover:neon-border transition-all group">
      <Icon className="w-8 h-8 text-neon-blue mb-4 transition-transform group-hover:scale-110" />
      <h4 className="text-white font-bold mb-2 uppercase tracking-wide text-sm">{title}</h4>
      <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
    </div>
  );
}
