import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Bot, User, Minimize2, Circle } from "lucide-react";
import { cn } from "../../lib/utils";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "model"; text: string }[]>([
    { role: "model", text: "Hello! I am Hussain's AI assistant. How can I help you discover his work today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;

    const userMessage = inputValue;
    setInputValue("");
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: messages.map(m => ({ 
            role: m.role, 
            parts: [{ text: m.text }] 
          }))
        })
      });

      const data = await response.json();
      if (data.text) {
        setMessages(prev => [...prev, { role: "model", text: data.text }]);
      } else {
        throw new Error("Invalid response");
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: "model", text: "Sorry, my neural link is experiencing interference. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-10 left-10 z-[70] w-16 h-16 rounded-full bg-neon-blue flex items-center justify-center text-black shadow-[0_0_20px_rgba(0,242,255,0.4)] hover:shadow-[0_0_30px_rgba(0,242,255,0.6)] transition-all",
          isOpen && "hidden"
        )}
      >
        <MessageSquare className="w-8 h-8" />
        <motion.div
           animate={{ scale: [1, 1.2, 1] }}
           transition={{ duration: 2, repeat: Infinity }}
           className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-black"
        />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-10 left-6 right-6 md:left-10 md:right-auto md:w-[400px] z-[90] glass-dark rounded-3xl overflow-hidden border border-white/10 shadow-3xl"
          >
            {/* Header */}
            <div className="p-4 bg-neon-blue flex items-center justify-between">
              <div className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Bot className="w-6 h-6" />
                  <Circle className="absolute -top-1 -right-1 w-2 h-2 fill-green-500 text-green-500 animate-pulse" />
                </div>
                <div className="flex flex-col">
                   <span className="font-bold text-sm leading-tight uppercase tracking-widest">Hussain AI</span>
                   <span className="text-[10px] font-bold opacity-70 uppercase tracking-tighter">Online & Ready</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setIsOpen(false)} className="text-black/60 hover:text-black">
                   <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div 
              ref={scrollRef}
              className="p-6 h-[400px] overflow-y-auto flex flex-col gap-4 bg-black/40 scrollbar-hide"
            >
              {messages.map((message, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "flex flex-col max-w-[85%] gap-1",
                    message.role === "user" ? "ml-auto" : "mr-auto"
                  )}
                >
                  <div className={cn(
                    "p-3 rounded-2xl text-sm font-sans",
                    message.role === "user" 
                      ? "bg-neon-blue text-black rounded-tr-none font-medium" 
                      : "glass border-white/10 text-white rounded-tl-none"
                  )}>
                    {message.role === "user" ? (
                       <div className="flex items-center gap-2 mb-1 opacity-50">
                          <User className="w-3 h-3" />
                       </div>
                    ) : (
                       <div className="flex items-center gap-2 mb-1 text-neon-blue">
                          <Bot className="w-3 h-3" />
                       </div>
                    )}
                    {message.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-2 mr-auto max-w-[85%]">
                  <div className="glass border-white/10 p-4 rounded-2xl rounded-tl-none">
                     <div className="flex gap-1">
                        <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-neon-blue rounded-full" />
                        <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-neon-blue rounded-full" />
                        <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-neon-blue rounded-full" />
                     </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <form 
              onSubmit={handleSendMessage}
              className="p-4 bg-white/5 border-t border-white/10 flex items-center gap-2"
            >
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about Hussain..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-blue text-sm text-white transition-all font-sans"
              />
              <button 
                type="submit"
                disabled={!inputValue.trim() || loading}
                className="p-3 bg-neon-blue rounded-xl text-black disabled:opacity-50 hover:shadow-lg transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
