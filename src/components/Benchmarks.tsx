import React from "react";
import { motion } from "motion/react";
import { BarChart3, TrendingDown, TrendingUp, MapPin, Building2, Users } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function Benchmarks() {
  const { t } = useLanguage();

  const metrics = [
    {
      title: "Average Revenue Growth",
      value: "+12.4%",
      peerValue: "+8.2%",
      status: "above",
      description: "vs. peer average in your city"
    },
    {
      title: "Operating Margin",
      value: "18.5%",
      peerValue: "22.1%",
      status: "below",
      description: "vs. top 10% of peers"
    },
    {
      title: "Days Sales Outstanding (DSO)",
      value: "42 days",
      peerValue: "35 days",
      status: "below",
      description: "vs. industry average"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Industry Benchmarks</h2>
          <p className="text-xs sm:text-sm text-slate-400">See how peer businesses in your city perform.</p>
        </div>
        <div className="flex items-center gap-3 bg-brand-surface border border-brand-border rounded-lg p-2">
          <div className="flex items-center gap-2 px-3 py-1 bg-brand-bg rounded text-xs text-slate-300">
            <Building2 className="w-3.5 h-3.5 text-brand-primary" />
            Retail / F&B
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-brand-bg rounded text-xs text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-brand-primary" />
            Mumbai, MH
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="hardware-widget p-5"
          >
            <h3 className="text-sm font-medium text-slate-400 mb-4">{metric.title}</h3>
            <div className="flex items-end gap-4 mb-2">
              <span className="text-3xl font-bold text-white">{metric.value}</span>
              <div className={`flex items-center gap-1 text-sm font-medium mb-1 ${
                metric.status === "above" ? "text-emerald-400" : "text-rose-400"
              }`}>
                {metric.status === "above" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {metric.peerValue}
              </div>
            </div>
            <p className="text-xs text-slate-500">{metric.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="hardware-widget p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Seasonal Trends Insight</h3>
            <p className="text-sm text-slate-400">Based on 1,200+ similar businesses in your region</p>
          </div>
        </div>

        <div className="bg-brand-bg/50 border border-brand-border rounded-xl p-6">
          <p className="text-slate-300 italic text-lg leading-relaxed">
            "Restaurants in Mumbai typically see a <span className="text-rose-400 font-bold">15% dip in revenue during July-August</span> due to monsoons. Top performing peers increase their delivery marketing spend by 20% in June to offset this."
          </p>
          <div className="mt-6 flex gap-3">
            <button className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-lg hover:bg-brand-primary/80 transition-colors">
              Apply to Forecast
            </button>
            <button className="px-4 py-2 bg-brand-surface border border-brand-border text-white text-xs font-bold rounded-lg hover:bg-brand-border/80 transition-colors">
              Ask AI CFO for Strategy
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
