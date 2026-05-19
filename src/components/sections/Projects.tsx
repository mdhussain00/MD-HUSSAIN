import { motion } from "motion/react";
import { ExternalLink, Github, Eye, Cpu, CloudSun } from "lucide-react";

const projects = [
  {
    title: "AI Homework Solver",
    desc: "AI-powered academic question solving platform with OCR, voice input support, and student dashboard.",
    tech: ["React", "Express", "LLM", "Auth", "REST API"],
    icon: Cpu,
    links: {
      github: "https://github.com/mdhussain00",
      live: "#"
    },
    image: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=2000&auto=format&fit=crop"
  },
  {
    title: "Weather Forecast App",
    desc: "Real-time weather application with 7-day forecast, geolocation, and animated weather states.",
    tech: ["JavaScript", "OpenWeather API", "Tailwind", "Motion"],
    icon: CloudSun,
    links: {
      github: "https://github.com/mdhussain00",
      live: "#"
    },
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=2000&auto=format&fit=crop"
  }
];

export default function Projects() {
  return (
    <div className="w-full flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold font-sans text-white uppercase tracking-tighter"
        >
          Selected <span className="text-neon-blue">Projects</span>
        </motion.h2>
        <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">From concept to production</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group relative flex flex-col glass rounded-3xl overflow-hidden border-white/5 hover:border-neon-blue/30 transition-all duration-500"
          >
            {/* Project Image */}
            <div className="aspect-video w-full overflow-hidden relative">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              
              {/* Floating Tech Icon */}
              <div className="absolute top-4 right-4 p-3 rounded-full glass border-neon-blue/30 text-neon-blue shadow-lg">
                <project.icon className="w-6 h-6" />
              </div>
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-white group-hover:text-neon-blue transition-colors uppercase tracking-tight">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {project.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono text-slate-300 uppercase tracking-widest border border-white/10 group-hover:border-neon-blue/20 transition-colors">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-auto">
                <a 
                  href={project.links.live}
                  className="flex-1 py-3 glass-dark border-white/10 hover:border-neon-blue/50 text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 rounded-xl transition-all"
                >
                  <Eye className="w-4 h-4" /> Live Demo
                </a>
                <a 
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass-dark border-white/10 hover:border-neon-blue/50 text-white rounded-xl transition-all"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Decorative Neon Ring on Hover */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-cyber-pink opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
