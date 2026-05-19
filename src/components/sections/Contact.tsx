import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Send, Phone, Mail, MapPin, Github, Linkedin, Globe, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Note: These IDs should be configured in .env and passed here
    // For now using placeholders. User needs to replace them.
    emailjs.sendForm(
      "service_placeholder", 
      "template_placeholder", 
      form.current!, 
      "user_placeholder"
    )
    .then(() => {
      setStatus("success");
      setLoading(false);
      form.current?.reset();
      setTimeout(() => setStatus("idle"), 5000);
    })
    .catch((err) => {
      console.error(err);
      setStatus("error");
      setLoading(false);
      setTimeout(() => setStatus("idle"), 5000);
    });
  };

  return (
    <div className="w-full flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-5xl font-bold font-sans text-white uppercase tracking-tighter"
        >
          Get In <span className="text-neon-blue">Touch</span>
        </motion.h2>
        <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">Let's build something epic together</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4"
        >
          <ContactInfoCard 
            icon={Phone} 
            label="Phone" 
            value="+91 8757609472" 
            href="tel:+918757609472"
          />
          <ContactInfoCard 
            icon={Mail} 
            label="Email" 
            value="mdh336963@gmail.com" 
            href="mailto:mdh336963@gmail.com"
          />
          <ContactInfoCard 
            icon={MapPin} 
            label="Location" 
            value="Darbhanga, Bihar, India" 
            href="https://maps.google.com/?q=Darbhanga,Bihar,India"
          />

          <div className="glass p-8 rounded-3xl mt-4 flex flex-col gap-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Follow the Signal</h4>
            <div className="flex gap-4">
               <SocialLink icon={Github} href="https://github.com/mdhussain00" color="hover:text-white" />
               <SocialLink icon={Linkedin} href="https://www.linkedin.com/in/mdhussain87" color="hover:text-neon-blue" />
               <SocialLink icon={Globe} href="https://mdhussain8757.blogspot.com/" color="hover:text-neon-purple" />
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2"
        >
          <form 
            ref={form} 
            onSubmit={sendEmail}
            className="glass-dark p-8 md:p-12 rounded-3xl border-white/5 flex flex-col gap-8 relative overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 ml-1">Name</label>
                <input 
                  type="text" 
                  name="user_name"
                  required
                  placeholder="IDENTIFY YOURSELF"
                  className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:neon-border focus:outline-none text-white font-sans transition-all placeholder:text-white/10"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 ml-1">Email</label>
                <input 
                  type="email" 
                  name="user_email"
                  required
                  placeholder="COMM_CHANNEL@DOMAIN.COM"
                  className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:neon-border focus:outline-none text-white font-sans transition-all placeholder:text-white/10"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 ml-1">Transmission Data</label>
              <textarea 
                name="message"
                required
                rows={5}
                placeholder="ENTER YOUR MESSAGE..."
                className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:neon-border focus:outline-none text-white font-sans transition-all resize-none placeholder:text-white/10"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-gradient-to-r from-neon-blue to-neon-purple text-black font-extrabold uppercase tracking-[0.3em] rounded-xl hover:shadow-[0_0_30px_rgba(0,242,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 group"
            >
              {loading ? "TRANSMITTING..." : (
                <>
                  Send Transmission <Send className="w-5 h-5 group-hover:translate-y-[-2px] group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            {/* Status Messages */}
            {status === "success" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-green-400 font-mono text-xs uppercase tracking-widest justify-center">
                <CheckCircle className="w-4 h-4" /> Message delivered successfully
              </motion.div>
            )}
            {status === "error" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-500 font-mono text-xs uppercase tracking-widest justify-center">
                <AlertCircle className="w-4 h-4" /> Bridge timeout. Try again later.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
}

function ContactInfoCard({ icon: Icon, label, value, href }: { icon: any, label: string, value: string, href: string }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="glass p-6 rounded-2xl flex items-center gap-6 group hover:border-neon-blue/30 transition-all border-white/5"
    >
      <div className="p-3 rounded-xl bg-neon-blue/10 text-neon-blue group-hover:bg-neon-blue group-hover:text-black transition-all">
        <Icon className="w-6 h-6" />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{label}</span>
        <span className="text-white font-bold tracking-tight">{value}</span>
      </div>
    </a>
  );
}

function SocialLink({ icon: Icon, href, color }: { icon: any, href: string, color: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={cn("p-4 rounded-xl glass-dark border-white/5 text-slate-400 transition-all hover:scale-110", color)}
    >
      <Icon className="w-6 h-6" />
    </a>
  );
}

import { cn } from "../../lib/utils";
