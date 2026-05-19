import { motion } from "motion/react";
import { Github, Star, GitFork, Users, Code2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function GithubStats() {
  const [stats, setStats] = useState({
    repos: 12,
    followers: 5,
    following: 10,
    public_gists: 0
  });

  useEffect(() => {
    // In a real app, you would fetch from GitHub API
    // fetch('https://api.github.com/users/mdhussain00')
    //   .then(res => res.json())
    //   .then(data => setStats(data));
  }, []);

  return (
    <div className="w-full flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold font-sans text-white uppercase tracking-tighter"
        >
          GitHub <span className="text-neon-blue">Activity</span>
        </motion.h2>
        <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">Open source contributions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Code2} label="Repositories" value={stats.repos} color="text-neon-blue" />
        <StatCard icon={Users} label="Followers" value={stats.followers} color="text-neon-purple" />
        <StatCard icon={Star} label="Total Stars" value={24} color="text-yellow-400" />
        <StatCard icon={GitFork} label="Forks" value={8} color="text-cyber-pink" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-8 overflow-hidden relative"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
             <Github className="w-8 h-8 text-white" />
             <h3 className="text-xl font-bold text-white uppercase tracking-wider">Contribution Graph</h3>
          </div>
          <a 
            href="https://github.com/mdhussain00" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-neon-blue text-xs font-mono uppercase tracking-widest hover:underline"
          >
            view complete profile
          </a>
        </div>
        
        {/* Placeholder for Contribution Graph */}
        <div className="w-full aspect-[4/1] bg-white/5 rounded-xl flex items-center justify-center border border-white/5 relative group overflow-hidden">
           <img 
             src="https://ghchart.rshah.org/00f2ff/mdhussain00" 
             alt="GitHub Contributions" 
             className="w-full h-full object-contain filter invert opacity-80 group-hover:opacity-100 transition-opacity"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any, label: string, value: number, color: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-dark p-8 rounded-3xl border-white/5 flex flex-col items-center text-center gap-4 group transition-all hover:neon-border"
    >
      <div className={cn("p-4 rounded-2xl bg-white/5 transition-colors group-hover:bg-white/10", color)}>
        <Icon className="w-8 h-8" />
      </div>
      <div className="flex flex-col">
        <span className="text-3xl font-extrabold text-white font-mono">{value}</span>
        <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">{label}</span>
      </div>
    </motion.div>
  );
}

import { cn } from "../../lib/utils";
