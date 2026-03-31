import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  Shield, 
  Network, 
  Store, 
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { Pricing } from "./Pricing";

interface LandingPageProps {
  onEnterApp: () => void;
}

const PHRASES = [
  "Prevent cash crises.",
  "Forecast with AI.",
  "Grow confidently.",
  "Make smart decisions."
];

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 20 } },
};

const TextReveal = ({ text }: { text: string }) => {
  return (
    <motion.span
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.05,
          },
        },
      }}
      className="inline-block"
    >
      {text.split("").map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          variants={{
            hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", damping: 12, stiffness: 100 } },
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
};

export function LandingPage({ onEnterApp }: LandingPageProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-y-auto overflow-x-hidden font-sans antialiased selection:bg-brand-primary/30">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/70 backdrop-blur-2xl border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 logo-gradient rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(147,51,234,0.3)]">
              <div className="flex items-end gap-[2px] h-4">
                <div className="w-[3px] bg-white/40 h-1.5 rounded-t-sm" />
                <div className="w-[3px] bg-white/60 h-2.5 rounded-t-sm" />
                <div className="w-[3px] bg-white/80 h-3 rounded-t-sm" />
                <div className="w-[3px] bg-white h-4 rounded-t-sm" />
              </div>
            </div>
            <span className="font-semibold tracking-wide text-sm">NexCash</span>
          </div>
          <button 
            onClick={onEnterApp}
            className="px-5 py-2 bg-white text-black font-semibold text-xs rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Log in / Get Started
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 min-h-[95vh] flex flex-col justify-center relative">
        {/* Background Grid & Glow */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-1/4 -right-64 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.15 } }
            }}
            className="space-y-8"
          >
            <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-brand-primary text-xs font-medium tracking-wide backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
              Collective AI Intelligence
            </motion.div>
            
            <motion.h1 variants={FADE_UP_ANIMATION_VARIANTS} className="text-5xl lg:text-7xl font-bold tracking-tighter leading-[1.1]">
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
                <TextReveal text="Financial health." />
              </span>
              <div className="h-[1.2em] relative overflow-hidden text-white mt-2">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={phraseIndex}
                    initial={{ y: 60, opacity: 0, filter: "blur(8px)", rotateX: -90 }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)", rotateX: 0 }}
                    exit={{ y: -60, opacity: 0, filter: "blur(8px)", rotateX: 90 }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                    className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-emerald-300 transform-gpu origin-bottom"
                  >
                    {PHRASES[phraseIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.h1>

            <motion.p variants={FADE_UP_ANIMATION_VARIANTS} className="text-lg lg:text-xl text-gray-400 max-w-xl leading-relaxed font-medium">
              "One bakery's data is noise. Ten thousand bakeries' data is a pattern."
            </motion.p>

            <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={onEnterApp}
                className="group flex items-center justify-center gap-2 px-8 py-4 bg-brand-primary text-black font-bold text-sm uppercase tracking-widest rounded-full hover:bg-brand-primary/90 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] hover:scale-105 active:scale-95"
              >
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={onEnterApp}
                className="group flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold text-sm rounded-full hover:bg-white/10 transition-all backdrop-blur-md"
              >
                View Demo
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
              </button>
            </motion.div>
          </motion.div>

          {/* Hero Visuals (Wealthsimple inspired floating elements) */}
          <div className="relative h-[500px] hidden lg:block perspective-1000">
            {/* Main Dashboard Card */}
            <motion.div 
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-10 w-80 bg-[#111]/80 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-2xl z-20"
              style={{ transform: "rotateY(-15deg) rotateX(5deg)" }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Net Position</h3>
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-brand-primary" />
                </div>
              </div>
              <div className="text-4xl font-bold text-white mb-2 tracking-tight">₹2,45,000</div>
              <div className="text-xs font-medium text-brand-primary flex items-center gap-1 bg-brand-primary/10 w-fit px-2 py-1 rounded-full">
                <ArrowRight className="w-3 h-3 -rotate-45" />
                +12.5% vs last month
              </div>
              
              {/* Mock Graph */}
              <div className="mt-8 h-24 flex items-end gap-2">
                {[40, 60, 45, 80, 65, 90, 100].map((h, i) => (
                  <div key={i} className="flex-1 bg-white/5 rounded-t-md relative group overflow-hidden">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-primary/50 to-brand-primary rounded-t-md"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Alert Card */}
            <motion.div 
              animate={{ y: [15, -15, 15] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 left-0 w-72 bg-[#111]/80 border border-red-500/20 rounded-3xl p-5 shadow-2xl backdrop-blur-2xl z-30"
              style={{ transform: "rotateY(10deg) rotateX(5deg)" }}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-red-500/10 flex items-center justify-center shrink-0 border border-red-500/20">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">Shortfall Warning</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">
                    Projected ₹50,000 gap in 5 days due to upcoming GST payment.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Success Card */}
            <motion.div 
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-40 -left-10 w-52 bg-[#111]/80 border border-white/10 rounded-2xl p-4 shadow-2xl backdrop-blur-2xl z-10"
              style={{ transform: "rotateZ(-5deg)" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Payroll Funded</div>
                  <div className="text-[11px] text-gray-400 font-medium">Crisis avoided</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/[0.02] border-y border-white/5" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              The Silent Killer of Small Businesses
            </h2>
            <p className="text-xl lg:text-2xl text-brand-primary font-medium mb-16 max-w-3xl mx-auto">
              82% of SMEs don't fail from bad business — they fail from bad cash timing!
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: Store,
                color: "text-red-400",
                bg: "bg-red-500/10",
                border: "border-red-500/20",
                title: "No Finance Team",
                desc: "SME owners juggle everything. A part-time CFO costs ₹1.5–4L/month. Out of reach for 99%."
              },
              {
                icon: Network,
                color: "text-orange-400",
                bg: "bg-orange-500/10",
                border: "border-orange-500/20",
                title: "Fragmented Data",
                desc: "Data is scattered across UPI, GST portals, banks, Tally, and messy spreadsheets."
              },
              {
                icon: AlertTriangle,
                color: "text-yellow-400",
                bg: "bg-yellow-500/10",
                border: "border-yellow-500/20",
                title: "Zero Visibility",
                desc: "No forecasting tools or alerts. Small businesses are forced to make decisions in the dark."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15, type: "spring", bounce: 0.3 }}
                className="p-8 bg-white/[0.03] border border-white/5 rounded-3xl hover:bg-white/[0.05] transition-colors"
              >
                <div className={`w-12 h-12 ${item.bg} ${item.border} border rounded-2xl flex items-center justify-center mb-6`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">What Makes Us Different?</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">No existing solution provides forward-looking financial intelligence for SMEs. Ours does.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                color: "text-blue-400",
                bg: "bg-blue-500/5",
                border: "border-blue-500/10",
                hover: "hover:bg-blue-500/10 hover:border-blue-500/20",
                title: "Federated AI",
                desc: "Your raw data never leaves your device. Only anonymised patterns feed the model. Privacy-first by design."
              },
              {
                icon: Network,
                color: "text-purple-400",
                bg: "bg-purple-500/5",
                border: "border-purple-500/10",
                hover: "hover:bg-purple-500/10 hover:border-purple-500/20",
                title: "Collective Intelligence",
                desc: "Every new SME that joins makes forecasts smarter for every existing member. The network effect for finance."
              },
              {
                icon: Store,
                color: "text-red-400",
                bg: "bg-red-500/5",
                border: "border-red-500/10",
                hover: "hover:bg-red-500/10 hover:border-red-500/20",
                title: "Built for SMEs only",
                desc: "Not a watered-down enterprise tool. Designed for owners with no finance background and 10 minutes to spare."
              },
              {
                icon: Lightbulb,
                color: "text-emerald-400",
                bg: "bg-emerald-500/5",
                border: "border-emerald-500/10",
                hover: "hover:bg-emerald-500/10 hover:border-emerald-500/20",
                title: "Actionable, not just visual",
                desc: "Other tools show you charts. We tell you what to do: which client to chase, which payment to defer, when to hire."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, type: "spring", bounce: 0.3 }}
                className={`p-10 ${item.bg} border ${item.border} rounded-3xl ${item.hover} transition-all duration-300 group`}
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4 tracking-tight">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed font-medium text-lg">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white/[0.02] border-y border-white/5">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
        >
          <Pricing />
        </motion.div>
      </section>

      {/* Footer CTA */}
      <footer className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-primary/5 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_100%,#000_70%,transparent_100%)] pointer-events-none" />
        <motion.div 
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tighter">Ready to take control of your cashflow?</h2>
          <p className="text-xl text-gray-400 mb-12 font-medium">Join thousands of SMEs making smarter financial decisions.</p>
          <button 
            onClick={onEnterApp}
            className="px-12 py-5 bg-white text-black font-bold text-sm rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            Get Started for Free
          </button>
        </motion.div>
      </footer>
    </div>
  );
}
