import { useState, useEffect } from "react";
import { motion } from "motion/react";
import ProfileImage from "../ui/ProfileImage";
import { Menu, X, Cpu, Github, Linkedin, Globe } from "lucide-react";
import { cn } from "../../lib/utils";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certificates" },
  { name: "Services", href: "#services" },
  { name: "Blog", href: "#blog" },
  { name: "Terminal", href: "#terminal" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active section
      const sections = navLinks.map(link => link.href.substring(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top <= 100) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-[80] transition-all duration-300 px-6 py-4",
        isScrolled ? "bg-black/60 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => scrollToSection("home")}
        >
          <ProfileImage size="sm" showEffects={false} className="group-hover:scale-105 transition-all" />
          <span className="font-sans font-bold text-xl tracking-tighter text-white">
            MD <span className="text-neon-blue">HUSSAIN</span>
          </span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => scrollToSection(link.href.substring(1))}
              className={cn(
                "text-sm font-medium tracking-widest uppercase transition-all relative py-2",
                activeSection === link.href.substring(1) 
                  ? "text-neon-blue" 
                  : "text-slate-400 hover:text-white"
              )}
            >
              {link.name}
              {activeSection === link.href.substring(1) && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-neon-blue shadow-[0_0_10px_rgba(0,242,255,0.8)]"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Social Icons & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 pr-4 border-r border-white/10">
             <a href="https://github.com/mdhussain00" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-neon-blue transition-colors">
               <Github className="w-5 h-5" />
             </a>
             <a href="https://www.linkedin.com/in/mdhussain87" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-neon-blue transition-colors">
               <Linkedin className="w-5 h-5" />
             </a>
             <a href="https://mdhussain8757.blogspot.com/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-neon-blue transition-colors">
               <Globe className="w-5 h-5" />
             </a>
          </div>
          
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={mobileMenuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-black/90 backdrop-blur-xl"
      >
        <div className="flex flex-col gap-4 p-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href.substring(1))}
              className={cn(
                "text-lg font-bold uppercase tracking-widest text-left",
                activeSection === link.href.substring(1) ? "text-neon-blue" : "text-white"
              )}
            >
              {link.name}
            </button>
          ))}
          <div className="flex gap-6 mt-4 pt-4 border-t border-white/10">
             <a href="https://github.com/mdhussain00" target="_blank" rel="noopener noreferrer" className="text-neon-blue border border-neon-blue/30 p-2 rounded-lg">
               <Github className="w-6 h-6" />
             </a>
             <a href="https://www.linkedin.com/in/mdhussain87" target="_blank" rel="noopener noreferrer" className="text-neon-blue border border-neon-blue/30 p-2 rounded-lg">
               <Linkedin className="w-6 h-6" />
             </a>
             <a href="https://mdhussain8757.blogspot.com/" target="_blank" rel="noopener noreferrer" className="text-neon-blue border border-neon-blue/30 p-2 rounded-lg">
               <Globe className="w-6 h-6" />
             </a>
          </div>
        </div>
      </motion.div>
    </nav>
  );
}
