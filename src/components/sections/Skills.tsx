import { motion } from "motion/react";
import { Code, Cloud, Database, Cpu, Layout, Workflow } from "lucide-react";

const skillCategories = [
  {
    title: "Programming",
    icon: Code,
    skills: [
      { name: "C", level: 90 },
      { name: "C++", level: 85 },
      { name: "Python", level: 80 },
      { name: "Java", level: 75 },
    ]
  },
  {
    title: "Web Development",
    icon: Layout,
    skills: [
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "React", level: 85 },
      { name: "Tailwind CSS", level: 90 },
    ]
  },
  {
    title: "Backend & DB",
    icon: Database,
    skills: [
      { name: "MySQL", level: 80 },
      { name: "Node.js", level: 70 },
      { name: "OOPs", level: 85 },
    ]
  },
  {
    title: "Infrastructure",
    icon: Cloud,
    skills: [
      { name: "Linux", level: 75 },
      { name: "AWS Basics", level: 65 },
      { name: "Cloud Computing", level: 70 },
    ]
  },
  {
    title: "Tools & Core",
    icon: Workflow,
    skills: [
      { name: "GitHub", level: 85 },
      { name: "DSA", level: 80 },
    ]
  }
];

export default function Skills() {
  return (
    <div className="w-full flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-5xl font-bold font-sans text-white uppercase tracking-tighter"
        >
          Technical <span className="text-neon-blue">Stack</span>
        </motion.h2>
        <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">The tools in my arsenal</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, i) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-2xl border-white/5 flex flex-col gap-6 group hover:border-neon-blue/30 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-neon-blue/10 text-neon-blue">
                <category.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wide">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {category.skills.map((skill) => (
                <div key={skill.name} className="skill-badge px-3 py-1">
                  {skill.name}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
