import { motion } from "motion/react";
import { Globe, Cpu, Layout, Smartphone, PieChart } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Building high-performance, scalable web applications with modern stacks like React and Node.",
    icon: Globe,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "AI Applications",
    desc: "Integrating LLMs and AI services to build intelligent, automated workflows and assistants.",
    icon: Cpu,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Frontend Design",
    desc: "Creating pixel-perfect, interactive, and responsive user interfaces with premium UX.",
    icon: Layout,
    color: "from-orange-500 to-yellow-500"
  },
  {
    title: "Portfolio Development",
    desc: "Unique and professional portfolios that showcase your brand with advanced animations.",
    icon: PieChart,
    color: "from-green-500 to-emerald-500"
  }
];

export default function Services() {
  return (
    <div className="w-full flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold font-sans text-white uppercase tracking-tighter"
        >
          My <span className="text-neon-blue">Services</span>
        </motion.h2>
        <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">Solutions I provide</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="glass-dark p-8 rounded-3xl border-white/5 hover:neon-border transition-all flex flex-col gap-6 group hover:translate-y-[-10px]"
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-black`}>
              <service.icon className="w-7 h-7" />
            </div>
            
            <div className="flex flex-col gap-3 font-sans">
              <h3 className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors uppercase tracking-tight">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
