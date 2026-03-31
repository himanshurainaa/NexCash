import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { AlertCircle, Calendar, ArrowRight, ShieldAlert, Clock, Send, Bot } from "lucide-react";

const ALERTS_DATA = [
  {
    id: 1,
    severity: "critical",
    title: "Shortfall Early Warning",
    description: "₹2.3L shortfall projected in week 3 of March.",
    date: "Mar 15 - Mar 21",
    action: "Review Options",
    icon: ShieldAlert,
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    border: "border-rose-500/50"
  },
  {
    id: 2,
    severity: "warning",
    title: "GST Deadline Approaching",
    description: "GSTR-3B filing due in 3 days. Estimated liability: ₹45,000.",
    date: "Due in 3 days",
    action: "Prepare Filing",
    icon: Calendar,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/50"
  },
  {
    id: 3,
    severity: "info",
    title: "Late Payment Pattern Detected",
    description: "Ravi Traders is averaging 12 days late on their last 3 invoices.",
    date: "Ongoing",
    action: "Send Reminder",
    icon: Clock,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/50"
  }
];

export function Alerts() {
  const [sendingId, setSendingId] = useState<number | null>(null);
  const [sentIds, setSentIds] = useState<number[]>([]);
  const [autoPilot, setAutoPilot] = useState(false);

  const sendTelegramAlert = async (alertItem: typeof ALERTS_DATA[0], silent = false) => {
    setSendingId(alertItem.id);
    try {
      const message = `🚨 *NexCash ${silent ? 'AUTO-ALERT' : 'Alert'}: ${alertItem.title}*\n\n*Severity:* ${alertItem.severity.toUpperCase()}\n*Details:* ${alertItem.description}\n*Timeline:* ${alertItem.date}\n\n_Please check your NexCash dashboard to take action._`;
      
      const response = await fetch("/api/alerts/telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Failed to send alert");
      }

      setSentIds((prev) => [...prev, alertItem.id]);
      if (!silent) window.alert("Alert sent to Telegram successfully!");
    } catch (error: any) {
      console.error("Error sending alert:", error);
      
      let errorMessage = error.message;
      if (errorMessage.includes("chat not found")) {
        errorMessage = "Telegram Error: Chat not found.\n\nFix: Open Telegram, search for your bot, and send it a '/start' or 'Hello' message first so it has permission to message you. Also double-check your TELEGRAM_CHAT_ID.";
      }
      
      if (!silent) window.alert(`Failed to send alert:\n\n${errorMessage}`);
    } finally {
      setSendingId(null);
    }
  };

  // Auto-Pilot Logic
  useEffect(() => {
    if (autoPilot) {
      // Find the first unsent critical alert
      const criticalAlert = ALERTS_DATA.find(
        (a) => a.severity === "critical" && !sentIds.includes(a.id)
      );
      
      if (criticalAlert) {
        // Simulate AI detection delay, then send
        const timer = setTimeout(() => {
          sendTelegramAlert(criticalAlert, true);
        }, 2000);
        return () => clearTimeout(timer);
      }
    }
  }, [autoPilot, sentIds]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">System Alerts</h2>
          <p className="text-xs sm:text-sm text-slate-400">Flags a cash gap 2-3 weeks before it hits.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <button
            onClick={() => setAutoPilot(!autoPilot)}
            className={`flex items-center gap-2 px-3 py-1.5 border rounded-lg text-xs font-bold transition-all ${
              autoPilot 
                ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]" 
                : "bg-brand-surface border-brand-border text-brand-muted hover:text-white"
            }`}
          >
            <Bot className="w-4 h-4" />
            AI Auto-Pilot {autoPilot ? "ON" : "OFF"}
            <div className={`w-1.5 h-1.5 rounded-full ml-1 ${autoPilot ? "bg-emerald-400 animate-pulse" : "bg-slate-600"}`} />
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-brand-surface border border-brand-border rounded-lg text-xs font-bold text-brand-primary">
            <AlertCircle className="w-4 h-4" />
            3 Active Alerts
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {ALERTS_DATA.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`hardware-widget p-6 border-l-4 ${alert.border} hover:bg-brand-surface/80 transition-colors`}
          >
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div className={`w-12 h-12 rounded-xl ${alert.bg} flex items-center justify-center shrink-0`}>
                <alert.icon className={`w-6 h-6 ${alert.color}`} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-bold text-white">{alert.title}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${alert.bg} ${alert.color}`}>
                    {alert.severity}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mb-2">{alert.description}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  {alert.date}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <button 
                  onClick={() => sendTelegramAlert(alert)}
                  disabled={sendingId === alert.id || sentIds.includes(alert.id)}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors ${
                    sentIds.includes(alert.id)
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-[#0088cc]/20 text-[#0088cc] hover:bg-[#0088cc]/30"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <Send className="w-4 h-4" />
                  {sendingId === alert.id ? "Sending..." : sentIds.includes(alert.id) ? "Sent" : "Telegram"}
                </button>
                <button className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors ${
                  alert.severity === "critical" 
                    ? "bg-rose-500/20 text-rose-400 hover:bg-rose-500/30" 
                    : alert.severity === "warning"
                      ? "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30"
                      : "bg-blue-500/20 text-blue-400 hover:bg-blue-500/30"
                }`}>
                  {alert.action}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
