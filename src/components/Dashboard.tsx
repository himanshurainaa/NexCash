import React, { useState } from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  Wallet,
  Receipt,
  Users,
  Plus,
  Info,
  Zap,
  FileText,
  CreditCard,
  Send
} from "lucide-react";
import { ForecastChart } from "./ForecastChart";
import { ConnectDataModal } from "./ConnectDataModal";
import { cn } from "../lib/utils";
import { useLanguage } from "../contexts/LanguageContext";
import { useData } from "../contexts/DataContext";
import { motion } from "motion/react";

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

export function Dashboard({ onNavigate }: { onNavigate: (view: any, message?: string) => void }) {
  const { t } = useLanguage();
  const { data } = useData();
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [forecastDays, setForecastDays] = useState<30 | 60 | 90>(30);

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <ConnectDataModal 
        isOpen={isConnectModalOpen} 
        onClose={() => setIsConnectModalOpen(false)} 
      />
      
      {/* Header with Connect Button */}
      <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{t("dashboard")}</h2>
          <p className="text-xs sm:text-sm text-slate-400">Welcome back, Priya. Here's your business at a glance.</p>
        </div>
        {!data.isDataConnected && (
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsConnectModalOpen(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-primary rounded-xl text-white font-bold hover:bg-brand-primary/80 transition-all shadow-lg shadow-brand-primary/20"
          >
            <Plus className="w-4 h-4" />
            {t("connectData")}
          </motion.button>
        )}
      </motion.div>

      {/* Quick Actions Bar */}
      <motion.div variants={item} className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <QuickActionButton 
          icon={Zap} 
          label="Analyze Cashflow" 
          onClick={() => onNavigate("chat", "Analyze my cashflow for the last 30 days and identify any potential risks.")} 
        />
        <QuickActionButton 
          icon={FileText} 
          label="Generate GST Report" 
          onClick={() => onNavigate("chat", "Help me generate a summary for my upcoming GSTR-3B filing.")} 
        />
        <QuickActionButton 
          icon={CreditCard} 
          label="Pay Suppliers" 
          onClick={() => onNavigate("chat", "Which suppliers are due for payment this week? Should I hold any payments to maintain my liquidity buffer?")} 
        />
        <QuickActionButton 
          icon={Send} 
          label="Send Invoices" 
          onClick={() => onNavigate("chat", "Draft a polite reminder email for Ravi Traders about their overdue invoice of ₹55,000.")} 
        />
      </motion.div>

      {/* Header Stats */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title={t("currentBalance")} 
          value={data.currentBalance} 
          change={data.isDataConnected ? "+12% vs last month" : "Connect data to see balance"} 
          trend={data.isDataConnected ? "up" : "neutral"}
          icon={Wallet}
        />
        <StatCard 
          title={t("avgRevenue")} 
          value={data.avgRevenue} 
          change={data.isDataConnected ? "+5% vs industry" : "Connect data to see revenue"} 
          trend={data.isDataConnected ? "up" : "neutral"}
          icon={TrendingUp}
        />
        <StatCard 
          title={t("pendingInvoices")} 
          value={data.pendingInvoices} 
          change={data.isDataConnected ? "3 clients overdue" : "Connect data to see invoices"} 
          trend={data.isDataConnected ? "down" : "neutral"}
          icon={Receipt}
        />
        <StatCard 
          title={t("nextGst")} 
          value={data.nextGstDate} 
          change={data.isDataConnected ? `${data.nextGstAmount} estimated` : "Connect data to see GST"} 
          trend="neutral"
          icon={Calendar}
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <motion.div variants={item} className="lg:col-span-2 hardware-widget p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h3 className="serif-header opacity-100 text-brand-primary mb-1">{t("cashFlowForecast")}</h3>
              <p className="text-[10px] font-mono text-brand-muted uppercase tracking-wider">{forecastDays}-day rolling projection / confidence: {forecastDays === 30 ? '94%' : forecastDays === 60 ? '88%' : '81%'}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-brand-bg rounded-lg p-1 border border-brand-border">
                {[30, 60, 90].map((days) => (
                  <button
                    key={days}
                    onClick={() => setForecastDays(days as 30 | 60 | 90)}
                    className={cn(
                      "px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded transition-colors",
                      forecastDays === days 
                        ? "bg-brand-surface text-brand-primary shadow-sm" 
                        : "text-brand-muted hover:text-white"
                    )}
                  >
                    {days}D
                  </button>
                ))}
              </div>
              <div className="hidden sm:flex items-center gap-4 text-[10px] sm:text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-brand-secondary" />
                  <span className="text-slate-400">Actual</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full border border-brand-primary border-dashed" />
                  <span className="text-slate-400">Forecast</span>
                </div>
              </div>
            </div>
          </div>
          <ForecastChart days={forecastDays} />
          
          {/* System Log Overlay */}
          <div className="mt-8 pt-6 border-t border-brand-border/30">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[9px] font-bold text-brand-primary uppercase tracking-widest">
                <div className="w-1 h-1 rounded-full bg-brand-primary animate-pulse" />
                Live_System_Log
              </div>
              <div className="text-[8px] font-mono text-brand-muted uppercase">Buffer_Status: Optimal</div>
            </div>
            <div className="h-16 overflow-hidden relative">
              <motion.div 
                animate={{ y: [0, -100] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="space-y-1"
              >
                <LogLine text="[06:50:30] Analyzing transaction vectors for MUM-RETAIL-042..." />
                <LogLine text="[06:50:32] Liquidity buffer verified at 15.4%." />
                <LogLine text="[06:50:35] Syncing with RBI reference rates..." />
                <LogLine text="[06:50:38] Anomaly detection protocol: 0 threats found." />
                <LogLine text="[06:50:41] Optimizing tax liability projections..." />
                <LogLine text="[06:50:44] Secure link established with HDFC-NODE-7." />
                <LogLine text="[06:50:47] Refreshing dashboard state..." />
              </motion.div>
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-brand-surface via-transparent to-brand-surface" />
            </div>
          </div>
        </motion.div>

        {/* Alerts & Nudges */}
        <div className="space-y-6">
          <motion.div variants={item} className="hardware-widget p-6">
            <h3 className="serif-header opacity-100 text-brand-primary mb-6 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5" />
              {t("criticalAlerts")}
            </h3>
            <div className="space-y-4">
              {data.isDataConnected ? (
                <>
                  <AlertItem 
                    severity="red"
                    title="Projected Shortfall"
                    description={`${data.shortfallGap} gap expected on ${data.shortfallDate}.`}
                    action="Send reminders to Ravi Traders"
                  />
                  <AlertItem 
                    severity="yellow"
                    title="GST Deadline"
                    description="GSTR-3B filing due in 3 days."
                    action="Review draft return"
                  />
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-slate-500 italic">No alerts yet. Connect your data to see critical insights.</p>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div variants={item} className="hardware-widget p-0">
            <div className="p-6 border-b border-brand-border/50">
              <h3 className="serif-header opacity-100 text-brand-primary flex items-center gap-2">
                <TrendingUp className="w-3.5 h-3.5" />
                {t("cfoNudges")}
              </h3>
            </div>
            <div className="divide-y divide-brand-border/30">
              {data.isDataConnected ? (
                <>
                  <NudgeItem 
                    icon={Clock}
                    text="Ravi Traders pays 12 days late on average. Hold next order?"
                  />
                  <NudgeItem 
                    icon={Users}
                    text="You can afford to hire a delivery boy (₹12K/mo) with 15% buffer."
                  />
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-slate-500 italic">Connect your data to get AI-powered CFO nudges.</p>
                </div>
              )}
              <div className="p-6 bg-brand-bg/30">
                <div className="flex items-center gap-2 text-[9px] text-brand-primary font-bold uppercase tracking-[0.2em] mb-3">
                  <Info className="w-3 h-3" />
                  System Protocol
                </div>
                <p className="text-[11px] text-brand-muted leading-relaxed mb-4">
                  AI-driven liquidity analysis active. Monitoring transaction patterns for anomalies.
                </p>
                <button 
                  onClick={() => onNavigate("features")}
                  className="text-[9px] font-bold text-brand-primary uppercase tracking-widest hover:underline"
                >
                  View Key Features →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Recent Transactions */}
      {data.isDataConnected && data.transactions.length > 0 && (
        <motion.div variants={item} className="hardware-widget">
          <div className="p-4 border-b border-brand-border flex items-center justify-between bg-brand-bg/50">
            <h3 className="serif-header opacity-100 text-brand-primary">{t("recentTransactions")}</h3>
            <button className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-muted hover:text-brand-primary transition-colors">
              {t("viewAll")}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-brand-border">
                  <th className="px-6 py-4 serif-header">{t("date")}</th>
                  <th className="px-6 py-4 serif-header">{t("description")}</th>
                  <th className="px-6 py-4 serif-header text-right">{t("amount")}</th>
                  <th className="px-6 py-4 serif-header text-center">{t("status")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/30">
                {data.transactions.slice(0, 5).map((tx, i) => (
                  <motion.tr 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="hover:bg-brand-primary/5 transition-colors group"
                  >
                    <td className="px-6 py-4 data-value text-[11px] text-brand-muted whitespace-nowrap">
                      {tx.date}
                    </td>
                    <td className="px-6 py-4 text-[11px] text-brand-ink font-medium">
                      {tx.description}
                    </td>
                    <td className={cn(
                      "px-6 py-4 data-value text-[11px] font-bold text-right whitespace-nowrap",
                      tx.type === "income" ? "text-brand-primary" : "text-red-400"
                    )}>
                      {tx.type === "income" ? "+" : "-"} {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(tx.amount)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={cn(
                        "px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-widest border",
                        tx.status === "paid" 
                          ? "bg-brand-primary/5 text-brand-primary border-brand-primary/20" 
                          : "bg-amber-500/5 text-amber-500 border-amber-500/20"
                      )}>
                        {t(tx.status)}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function QuickActionButton({ icon: Icon, label, onClick }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, backgroundColor: "rgba(16, 185, 129, 0.1)" }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-2 bg-brand-surface border border-brand-border rounded-lg text-[10px] font-bold uppercase tracking-widest text-brand-muted hover:text-brand-primary transition-all whitespace-nowrap"
    >
      <Icon className="w-3 h-3" />
      {label}
    </motion.button>
  );
}

function LogLine({ text }: { text: string }) {
  return (
    <div className="text-[9px] font-mono text-brand-muted/60 whitespace-nowrap overflow-hidden text-ellipsis">
      {text}
    </div>
  );
}

function StatCard({ title, value, change, trend, icon: Icon }: any) {
  return (
    <div className="hardware-widget p-5 group hover:border-brand-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-1">
          <h4 className="serif-header">{title}</h4>
          <div className="data-value text-2xl font-medium text-white leading-none">
            {value}
          </div>
        </div>
        <div className={cn(
          "p-2 rounded border border-brand-border bg-brand-bg group-hover:bg-brand-primary/10 transition-colors",
          trend === "up" ? "text-brand-primary" : trend === "down" ? "text-red-500" : "text-brand-muted"
        )}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      
      <div className="flex items-center gap-2 pt-3 border-t border-brand-border/50">
        <div className={cn(
          "w-1.5 h-1.5 rounded-full animate-pulse",
          trend === "up" ? "bg-brand-primary shadow-[0_0_8px_rgba(16,185,129,0.5)]" : trend === "down" ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" : "bg-brand-muted"
        )} />
        <p className={cn(
          "text-[10px] font-mono uppercase tracking-wider",
          trend === "up" ? "text-brand-primary" : trend === "down" ? "text-red-500" : "text-brand-muted"
        )}>
          {change}
        </p>
      </div>
    </div>
  );
}

function AlertItem({ severity, title, description, action }: any) {
  return (
    <div className={cn(
      "p-4 border-l-2 relative overflow-hidden group",
      severity === "red" ? "bg-red-500/5 border-red-500/50" : "bg-amber-500/5 border-amber-500/50"
    )}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-1 h-1 rounded-full",
            severity === "red" ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" : "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]"
          )} />
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-white">{title}</h5>
        </div>
        <span className="text-[9px] font-mono opacity-30 uppercase">System Alert</span>
      </div>
      <p className="text-[11px] text-brand-muted leading-relaxed mb-4">{description}</p>
      <button className={cn(
        "w-full text-[9px] font-bold uppercase tracking-[0.2em] py-2 border border-current transition-all hover:bg-current hover:text-black",
        severity === "red" ? "text-red-500" : "text-amber-500"
      )}>
        {action}
      </button>
    </div>
  );
}

function NudgeItem({ icon: Icon, text }: any) {
  return (
    <div className="flex gap-4 p-4 border-b border-brand-border/30 last:border-0 hover:bg-brand-primary/5 transition-colors group cursor-pointer">
      <div className="shrink-0 pt-1">
        <Icon className="w-3.5 h-3.5 text-brand-muted group-hover:text-brand-primary transition-colors" />
      </div>
      <p className="text-[11px] text-brand-muted leading-relaxed group-hover:text-brand-ink transition-colors font-medium">
        {text}
      </p>
    </div>
  );
}
