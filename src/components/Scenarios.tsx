import React, { useState } from "react";
import { motion } from "motion/react";
import { TrendingUp, AlertTriangle, Play, RefreshCw, DollarSign, Users, Calendar, Plus } from "lucide-react";

export function Scenarios() {
  const [activeScenario, setActiveScenario] = useState<string | null>(null);

  const scenarios = [
    {
      id: "late-payment",
      title: "What if my biggest client pays 30 days late?",
      icon: AlertTriangle,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      impact: "-₹1.2L Cashflow Gap",
      description: "Tests liquidity if Ravi Traders delays their ₹1.2L invoice from March 15 to April 15."
    },
    {
      id: "hire-staff",
      title: "Can I afford to hire someone next month?",
      icon: Users,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      impact: "Safe to hire",
      description: "Models adding a ₹25,000/mo salary starting April 1st against projected revenue."
    },
    {
      id: "equipment",
      title: "Buy new equipment vs. lease?",
      icon: DollarSign,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      impact: "Lease saves ₹40K upfront",
      description: "Compares a ₹1.5L outright purchase vs. ₹8,000/mo lease over 24 months."
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Scenario Modelling</h2>
          <p className="text-xs sm:text-sm text-slate-400">Test decisions before you make them. No spreadsheet needed.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-brand-surface border border-brand-border rounded-lg text-xs font-bold text-white hover:bg-brand-border/80 transition-colors">
          <Plus className="w-4 h-4" />
          Custom Scenario
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {scenarios.map((scenario, i) => (
          <motion.div
            key={scenario.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`hardware-widget p-6 cursor-pointer border-2 transition-all ${
              activeScenario === scenario.id ? "border-brand-primary" : "border-transparent hover:border-brand-border"
            }`}
            onClick={() => setActiveScenario(scenario.id)}
          >
            <div className={`w-12 h-12 rounded-xl ${scenario.bg} flex items-center justify-center mb-4`}>
              <scenario.icon className={`w-6 h-6 ${scenario.color}`} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{scenario.title}</h3>
            <p className="text-sm text-slate-400 mb-4 h-16">{scenario.description}</p>
            <div className="flex items-center justify-between pt-4 border-t border-brand-border/50">
              <span className={`text-xs font-bold ${scenario.color}`}>{scenario.impact}</span>
              <button className="w-8 h-8 rounded-full bg-brand-bg flex items-center justify-center hover:bg-brand-primary/20 transition-colors">
                <Play className="w-3 h-3 text-white" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {activeScenario && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="hardware-widget p-6 mt-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <RefreshCw className="w-5 h-5 text-brand-primary animate-spin-slow" />
            <h3 className="text-lg font-bold text-white">Running Simulation...</h3>
          </div>
          
          <div className="bg-brand-bg/50 border border-brand-border rounded-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-bold text-slate-300 mb-4">Baseline vs. Scenario</h4>
                <div className="h-48 bg-brand-surface rounded-lg border border-brand-border flex items-center justify-center">
                  <span className="text-slate-500 text-xs font-mono">Chart Simulation Rendered Here</span>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-300 mb-4">AI CFO Analysis</h4>
                <div className="space-y-4">
                  <p className="text-sm text-slate-400 leading-relaxed">
                    If Ravi Traders delays payment by 30 days, your cash buffer drops to <span className="text-rose-400 font-bold">₹45,000</span> in Week 3 of April. This is below your minimum safe threshold.
                  </p>
                  <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                    <h5 className="text-xs font-bold text-amber-500 mb-2 uppercase tracking-wider">Recommended Action</h5>
                    <p className="text-sm text-slate-300">
                      Delay your planned inventory purchase by 2 weeks or draw ₹50,000 from your working capital line to maintain a safe buffer.
                    </p>
                  </div>
                  <button className="w-full py-2 bg-brand-primary text-white text-xs font-bold rounded-lg hover:bg-brand-primary/80 transition-colors">
                    Draft Email to Ravi Traders
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
