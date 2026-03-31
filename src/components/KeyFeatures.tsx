import React from "react";
import { motion } from "motion/react";
import { 
  LineChart, 
  AlertTriangle, 
  BarChart3, 
  CheckCircle2, 
  MessageSquare, 
  TrendingUp 
} from "lucide-react";

const features = [
  {
    id: "forecast",
    icon: LineChart,
    title: "30/60/90-day forecast",
    description: "Inflows, outflows & net position — updated daily.",
    quote: "\"Here's your cash for the next 90 days — and why.\"",
    color: "text-[#818cf8]",
    bg: "bg-[#818cf8]/10",
    border: "border-[#818cf8]/20",
    quoteBg: "bg-[#818cf8]/10",
    quoteBorder: "border-[#818cf8]/20"
  },
  {
    id: "shortfall",
    icon: AlertTriangle,
    title: "Shortfall early warning",
    description: "Flags a cash gap 2-3 weeks before it hits.",
    quote: "\"₹2.3L shortfall in week 3 of March — here's what to do.\"",
    color: "text-[#fb7185]",
    bg: "bg-[#fb7185]/10",
    border: "border-[#fb7185]/20",
    quoteBg: "bg-[#fb7185]/10",
    quoteBorder: "border-[#fb7185]/20"
  },
  {
    id: "benchmarks",
    icon: BarChart3,
    title: "Industry benchmarks",
    description: "See how peer businesses in your city perform.",
    quote: "\"Bakeries in Delhi see a 34% dip in June — plan ahead.\"",
    color: "text-[#34d399]",
    bg: "bg-[#34d399]/10",
    border: "border-[#34d399]/20",
    quoteBg: "bg-[#34d399]/10",
    quoteBorder: "border-[#34d399]/20"
  },
  {
    id: "action",
    icon: CheckCircle2,
    title: "Action engine",
    description: "Specific nudges based on your data, not generic advice.",
    quote: "\"Send reminders to these 3 clients — they pay 12 days late.\"",
    color: "text-[#fbbf24]",
    bg: "bg-[#fbbf24]/10",
    border: "border-[#fbbf24]/20",
    quoteBg: "bg-[#fbbf24]/10",
    quoteBorder: "border-[#fbbf24]/20"
  },
  {
    id: "chat",
    icon: MessageSquare,
    title: "CFO chat",
    description: "Ask anything in plain language, get a clear answer.",
    quote: "\"Can I afford to hire someone next month?\"",
    color: "text-[#60a5fa]",
    bg: "bg-[#60a5fa]/10",
    border: "border-[#60a5fa]/20",
    quoteBg: "bg-[#60a5fa]/10",
    quoteBorder: "border-[#60a5fa]/20"
  },
  {
    id: "scenario",
    icon: TrendingUp,
    title: "Scenario modelling",
    description: "Test decisions before you make them. No spreadsheet needed.",
    quote: "\"What if my biggest client pays 30 days late?\"",
    color: "text-[#2dd4bf]",
    bg: "bg-[#2dd4bf]/10",
    border: "border-[#2dd4bf]/20",
    quoteBg: "bg-[#2dd4bf]/10",
    quoteBorder: "border-[#2dd4bf]/20"
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export function KeyFeatures() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-medium text-white tracking-tight">
          Key Features
        </h2>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {features.map((feature) => (
          <motion.div
            key={feature.id}
            variants={item}
            className={`flex flex-col h-full bg-[#111318] border ${feature.border} rounded-2xl p-6 transition-all hover:scale-[1.02] hover:shadow-xl`}
          >
            <div className={`w-10 h-10 rounded-lg ${feature.bg} flex items-center justify-center mb-5`}>
              <feature.icon className={`w-5 h-5 ${feature.color}`} strokeWidth={2} />
            </div>
            
            <h3 className="text-lg font-semibold text-white mb-2">
              {feature.title}
            </h3>
            
            <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
              {feature.description}
            </p>
            
            <div className={`mt-auto p-4 rounded-xl ${feature.quoteBg} border ${feature.quoteBorder}`}>
              <p className="text-slate-200 text-sm italic font-medium">
                {feature.quote}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
