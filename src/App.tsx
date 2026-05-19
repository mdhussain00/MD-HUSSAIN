import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import LoadingScreen from "./components/ui/LoadingScreen";
import Background3D from "./components/ui/Background3D";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import ProfileImage from "./components/ui/ProfileImage";
import AdminUploadModal from "./components/ui/AdminUploadModal";
import { Settings } from "lucide-react";
import { useProfile } from "./contexts/ProfileContext";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import GithubStats from "./components/sections/GithubStats";
import Blog from "./components/sections/Blog";
import Terminal from "./components/sections/Terminal";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import AIAssistant from "./components/ui/AIAssistant";
import FloatingProfile from "./components/ui/FloatingProfile";
import Services from "./components/sections/Services";
import Certificates from "./components/sections/Certificates";
import { ChevronUp } from "lucide-react";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { isUploadModalOpen, setIsUploadModalOpen } = useProfile();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      document.documentElement.style.setProperty('--x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--y', `${e.clientY}px`);
    };

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <LoadingScreen key="loading" />
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative min-h-screen bg-gradient-cyber"
        >
          {/* Custom Glow Follower */}
          <div className="glow-overlay" />
          
          {/* 3D Background */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <Background3D />
          </div>

          <div className="relative z-10 flex flex-col">
            <Navbar />
            
            <main className="flex-grow">
              <section id="home">
                <Hero />
              </section>
              
              <section id="about" className="py-20 px-6 max-w-7xl mx-auto w-full">
                <About />
              </section>

              <section id="skills" className="py-20 px-6 bg-black/20">
                <div className="max-w-7xl mx-auto w-full">
                  <Skills />
                </div>
              </section>

              <section id="projects" className="py-20 px-6 max-w-7xl mx-auto w-full">
                <Projects />
              </section>

              <section id="certificates" className="py-20 px-6 max-w-7xl mx-auto w-full">
                <Certificates />
              </section>

              <section id="services" className="py-20 px-6 bg-black/20">
                <div className="max-w-7xl mx-auto w-full">
                  <Services />
                </div>
              </section>

              <section id="github" className="py-20 px-6 max-w-7xl mx-auto w-full">
                <GithubStats />
              </section>

              <section id="blog" className="py-20 px-6 bg-black/20">
                <div className="max-w-7xl mx-auto w-full">
                  <Blog />
                </div>
              </section>

              <section id="terminal" className="py-20 px-6 max-w-7xl mx-auto w-full">
                <Terminal />
              </section>

              <section id="contact" className="py-20 px-6 max-w-7xl mx-auto w-full">
                <Contact />
              </section>
            </main>


            <Footer />
          </div>

          {/* UI Elements */}
          <AIAssistant />
          
          <FloatingProfile />

          {/* Hidden Admin Button */}
          <button 
            onClick={() => setIsUploadModalOpen(true)}
            className="fixed bottom-4 left-4 z-[60] p-3 text-slate-800 hover:text-neon-blue transition-colors opacity-10 hover:opacity-100"
            title="Admin Login"
          >
            <Settings className="w-4 h-4" />
          </button>

          <AdminUploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} />
          
          {/* Scroll to Top */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                onClick={scrollToTop}
                className="fixed bottom-10 right-10 z-50 p-4 rounded-full glass border-neon-blue/30 text-neon-blue hover:bg-neon-blue/20 transition-all cursor-pointer lg:hidden"
                id="scroll-to-top"
              >
                <ChevronUp className="w-6 h-6" />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
