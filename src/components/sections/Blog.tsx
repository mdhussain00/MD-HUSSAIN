import { motion } from "motion/react";
import { BookOpen, ExternalLink, Clock, Hash } from "lucide-react";

const blogPosts = [
  {
    title: "Understanding AI/LLMs for Students",
    excerpt: "A comprehensive guide to getting started with LLMs and building your first AI-powered application.",
    date: "May 15, 2024",
    category: "AI Tutorials",
    link: "https://mdhussain8757.blogspot.com/"
  },
  {
    title: "Mastering React Animations with Framer Motion",
    excerpt: "How to breathe life into your React applications using advanced motion triggers and sequences.",
    date: "April 28, 2024",
    category: "Coding",
    link: "https://mdhussain8757.blogspot.com/"
  },
  {
    title: "The Future of Cloud Computing in 2025",
    excerpt: "Exploring the next frontier of serverless architectures and decentralized cloud systems.",
    date: "March 12, 2024",
    category: "Tech Trends",
    link: "https://mdhussain8757.blogspot.com/"
  }
];

export default function Blog() {
  return (
    <div className="w-full flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-5xl font-bold font-sans text-white uppercase tracking-tighter"
        >
          Tech <span className="text-neon-blue">Insights</span>
        </motion.h2>
        <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">Latest from my blog</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, i) => (
          <motion.div
            key={post.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl border-white/5 flex flex-col gap-6 group hover:border-neon-purple/30 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-neon-purple opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <div className="skill-badge px-2 py-0.5">
                  {post.category}
                </div>
                <div className="text-[10px] text-slate-500 font-mono tracking-tighter">
                  {post.date}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors leading-tight uppercase tracking-tight">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
              </div>

              <a 
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-2 text-white font-bold uppercase tracking-widest text-[9px] hover:text-neon-blue transition-colors group/link"
              >
                ACCESS_LOG <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="flex justify-center"
      >
        <a 
          href="https://mdhussain8757.blogspot.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-10 py-4 glass border-white/10 hover:neon-border text-white font-bold uppercase tracking-[0.2em] rounded-xl transition-all flex items-center gap-3"
        >
          <BookOpen className="w-5 h-5" /> Visit Google Blog
        </a>
      </motion.div>
    </div>
  );
}
