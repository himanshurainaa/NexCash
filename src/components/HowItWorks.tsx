import React, { useState } from "react";
import { 
  Database, 
  BrainCircuit, 
  LineChart, 
  ArrowRight, 
  CheckCircle2,
  Upload,
  Link as LinkIcon
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "motion/react";
import { ConnectDataModal } from "./ConnectDataModal";

export function HowItWorks() {
  const { t } = useLanguage();
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);

  const steps = [
    {
      id: 1,
      title: t("step1Title"),
      description: t("step1Desc"),
      icon: Database,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      details: [
        { icon: LinkIcon, text: t("bankApi") },
        { icon: Upload, text: t("uploadCsv") }
      ]
    },
    {
      id: 2,
      title: t("step2Title"),
      description: t("step2Desc"),
      icon: BrainCircuit,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      details: [
        { icon: CheckCircle2, text: "Income Patterns" },
        { icon: CheckCircle2, text: "Expense Tracking" }
      ]
    },
    {
      id: 3,
      title: t("step3Title"),
      description: t("step3Desc"),
      icon: LineChart,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      details: [
        { icon: CheckCircle2, text: "Cash Flow Forecasts" },
        { icon: CheckCircle2, text: "Actionable Insights" }
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <ConnectDataModal 
        isOpen={isConnectModalOpen} 
        onClose={() => setIsConnectModalOpen(false)} 
      />
      
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-white mb-4">
          {t("howItWorks")}
        </h2>
        <p className="text-slate-400 max-w-lg mx-auto">
          Get started in 3 simple steps. No complex setup, just connect and grow.
        </p>
      </div>

      <div className="relative">
        {/* Connection Lines (Desktop) */}
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm relative group hover:border-brand-primary/50 transition-colors"
            >
              <div className={`w-12 h-12 ${step.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <step.icon className={`w-6 h-6 ${step.color}`} />
              </div>
              
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-xs font-bold text-slate-400 border border-slate-700">
                {step.id}
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                {step.description}
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-800">
                {step.details.map((detail, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-500">
                    <detail.icon className="w-3 h-3" />
                    <span>{detail.text}</span>
                  </div>
                ))}
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute -right-6 top-1/2 -translate-y-1/2 text-slate-700">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-20 text-center">
        <div 
          onClick={() => setIsConnectModalOpen(true)}
          className="inline-flex items-center gap-3 px-6 py-3 bg-brand-primary rounded-full text-white font-bold hover:bg-brand-primary/80 transition-all cursor-pointer shadow-lg shadow-brand-primary/20"
        >
          <span>Get Started Now</span>
          <ArrowRight className="w-4 h-4" />
        </div>
        <p className="mt-4 text-xs text-slate-500 italic">
          "So instead of guessing… you can actually plan ahead."
        </p>
      </div>
    </div>
  );
}
