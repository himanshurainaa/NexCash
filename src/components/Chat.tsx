import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2, Sparkles } from "lucide-react";
import { AIService, BusinessContext, IndustryBenchmark } from "../services/ai";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

const mockContext: BusinessContext = {
  businessType: "Retail clothing store",
  city: "Delhi",
  monthlyAvgRevenue: 420000,
  currentBalance: 112000,
  last90DaysInflows: [420000, 380000, 450000],
  last90DaysOutflows: [350000, 320000, 380000],
  outstandingInvoices: [
    { client: "Ravi Traders", amount: 55000, dueDate: "2026-03-28" },
    { client: "Sonia Boutique", amount: 22000, dueDate: "2026-04-05" }
  ],
  upcomingObligations: [
    { type: "GST", amount: 38000, date: "2026-03-20" },
    { type: "Rent", amount: 45000, date: "2026-04-01" }
  ],
  latePayingClients: [
    { name: "Ravi Traders", avgDelay: 12, amount: 55000 }
  ]
};

const mockBenchmark: IndustryBenchmark = {
  sector: "Retail clothing",
  cityPeerData: "Seasonal patterns show 15% dip in March, avg payment cycle 45 days.",
  nationalSectorData: "Annual peaks during Diwali and Wedding season."
};

export function Chat({ initialMessage }: { initialMessage?: string }) {
  const { language, t } = useLanguage();
  const [messages, setMessages] = useState<{ role: "user" | "model"; text: string }[]>([
    { role: "model", text: "Hello! I'm your **Nexcash CFO**. How can I help you with your business finances today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const aiService = useRef<AIService | null>(null);

  useEffect(() => {
    aiService.current = new AIService();
  }, []);

  useEffect(() => {
    if (initialMessage && aiService.current && messages.length === 1) {
      handleSend(initialMessage);
    }
  }, [initialMessage, aiService.current]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (messageText: string = input) => {
    if (!messageText.trim() || isLoading || !aiService.current) return;

    const userMsg = messageText;
    if (messageText === input) setInput("");
    
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      
      const response = await aiService.current.chat(userMsg, history, mockContext, mockBenchmark, language);
      setMessages(prev => [...prev, { role: "model", text: response }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: "model", text: "🔴 **Error**: I'm having trouble connecting to my brain. Please check your API key." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-brand-surface border border-brand-border rounded-xl overflow-hidden shadow-2xl">
      <div className="p-4 border-bottom border-brand-border bg-brand-surface/50 flex items-center gap-2">
        <Bot className="w-5 h-5 text-brand-secondary" />
        <h2 className="font-semibold text-slate-200">Nexcash CFO</h2>
        <div className="ml-auto flex items-center gap-1 text-[10px] text-brand-secondary uppercase tracking-wider font-bold">
          <Sparkles className="w-3 h-3" />
          AI Active
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={cn(
                "flex gap-3 max-w-[85%]",
                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                msg.role === "user" ? "bg-brand-secondary text-brand-bg" : "bg-brand-surface text-brand-secondary border border-brand-border"
              )}>
                {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={cn(
                "p-3 rounded-2xl text-sm leading-relaxed",
                msg.role === "user" 
                  ? "bg-brand-secondary text-white rounded-tr-none" 
                  : "bg-brand-surface text-slate-200 rounded-tl-none border border-brand-border"
              )}>
                <div className="whitespace-pre-wrap prose prose-invert prose-sm max-w-none">
                  {msg.text.split('\n').map((line, j) => (
                    <p key={j} className={cn(j > 0 && "mt-2")}>
                      {line.split('**').map((part, k) => 
                        k % 2 === 1 ? <strong key={k}>{part}</strong> : part
                      )}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3 mr-auto"
          >
            <div className="w-8 h-8 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center animate-pulse">
              <Bot className="w-4 h-4 text-brand-secondary" />
            </div>
            <div className="p-4 bg-brand-surface rounded-2xl rounded-tl-none border border-brand-border flex items-center gap-1">
              <motion.div 
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                className="w-1 h-1 bg-brand-secondary rounded-full" 
              />
              <motion.div 
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                className="w-1 h-1 bg-brand-secondary rounded-full" 
              />
              <motion.div 
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                className="w-1 h-1 bg-brand-secondary rounded-full" 
              />
            </div>
          </motion.div>
        )}
      </div>

      <div className="p-4 bg-brand-bg border-t border-brand-border">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder={t("askCfo")}
            className="w-full bg-brand-surface text-slate-200 rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 placeholder-slate-500/30"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand-secondary hover:bg-brand-secondary/10 rounded-lg transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
