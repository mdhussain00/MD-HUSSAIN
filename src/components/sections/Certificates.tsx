import { motion } from "motion/react";
import { Award, Download, ExternalLink, ShieldCheck } from "lucide-react";

const certificates = [
  {
    title: "AI Homework Solver Project Excellence",
    issuer: "Internal Engineering Board",
    date: "2024",
    link: "#",
    image: "https://images.unsplash.com/photo-1589330694653-93d39535039f?q=80&w=2000&auto=format&fit=crop"
  },
  {
    title: "Computer Science Diploma - High Honors",
    issuer: "Technical University",
    date: "2023",
    link: "#",
    image: "https://images.unsplash.com/photo-1544652478-6653e09f18a2?q=80&w=2000&auto=format&fit=crop"
  }
];

export default function Certificates() {
  return (
    <div className="w-full flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-5xl font-bold font-sans text-white uppercase tracking-tighter"
        >
          Verified <span className="text-neon-blue">Certificates</span>
        </motion.h2>
        <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">Honors & Specialized Credentials</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group glass p-6 rounded-3xl border-white/5 hover:border-neon-blue/40 transition-all flex flex-col md:flex-row gap-6 items-center"
          >
            <div className="w-full md:w-40 aspect-square rounded-2xl overflow-hidden glass-dark border-white/10 flex-shrink-0 relative">
               <img src={cert.image} alt={cert.title} className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <ShieldCheck className="w-12 h-12 text-neon-blue/50 group-hover:text-neon-blue transition-colors" />
               </div>
            </div>

            <div className="flex flex-col gap-3 text-center md:text-left flex-grow">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors">{cert.title}</h3>
                <span className="text-xs text-neon-blue font-mono uppercase tracking-[0.2em]">{cert.issuer}</span>
              </div>
              <p className="text-xs text-slate-500 font-sans tracking-wide">Achieved in {cert.date}</p>
              
              <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
                <a href={cert.link} className="text-white hover:text-neon-blue transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                  <ExternalLink className="w-4 h-4" /> View
                </a>
                <button className="text-white hover:text-neon-blue transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                  <Download className="w-4 h-4" /> Download
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
