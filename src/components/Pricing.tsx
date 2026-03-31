import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, Clock } from "lucide-react";
import { cn } from "../lib/utils";

type BillingCycle = "one-month" | "monthly" | "yearly";

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4">
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-3xl font-bold text-white uppercase tracking-widest mb-6">Upgrade your protocol</h2>
        
        {/* Billing Toggle */}
        <div className="flex items-center bg-brand-bg border border-brand-border rounded p-1">
          <button
            onClick={() => setBillingCycle("one-month")}
            className={cn(
              "px-6 py-2 text-xs font-bold uppercase tracking-widest rounded transition-all",
              billingCycle === "one-month" ? "bg-brand-surface text-white" : "text-brand-muted hover:text-white"
            )}
          >
            One-Month
          </button>
          <button
            onClick={() => setBillingCycle("monthly")}
            className={cn(
              "px-6 py-2 text-xs font-bold uppercase tracking-widest rounded transition-all",
              billingCycle === "monthly" ? "bg-brand-surface text-white" : "text-brand-muted hover:text-white"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle("yearly")}
            className={cn(
              "px-6 py-2 text-xs font-bold uppercase tracking-widest rounded transition-all flex items-center gap-2",
              billingCycle === "yearly" ? "bg-brand-surface text-white" : "text-brand-muted hover:text-white"
            )}
          >
            Yearly <span className="text-brand-primary">Save 25%</span>
          </button>
        </div>
      </div>

      <motion.div 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1 } }
        }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {/* Lite Plan */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 30 },
            show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.3 } }
          }}
          className="hardware-widget bg-brand-surface/50 border border-brand-border p-6 flex flex-col relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTYsIDE4NSwgMTI5LCAwLjEpIi8+PC9zdmc+')] opacity-50" />
          <div className="relative z-10 flex flex-col h-full">
            <h3 className="text-brand-primary font-bold text-lg mb-4">Lite</h3>
            <div className="mb-2">
              <span className="text-4xl font-bold text-white">₹300</span>
            </div>
            <p className="text-brand-muted text-xs mb-6">per month, billed monthly</p>
            
            <div className="h-px bg-brand-border w-full mb-6" />
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-sm text-white">
                <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>₹500 Basic usage + Bonus usage</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white">
                <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>Unlimited Autocomplete</span>
              </li>
            </ul>
            
            <button className="w-full py-3 bg-brand-bg border border-brand-border text-white font-bold text-xs uppercase tracking-widest hover:bg-brand-border transition-colors rounded">
              Upgrade plan
            </button>
          </div>
        </motion.div>

        {/* Pro Plan (Highlighted) */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 30 },
            show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.3 } }
          }}
          className="hardware-widget bg-brand-surface border-2 border-brand-primary p-0 flex flex-col relative overflow-hidden transform lg:-translate-y-4 shadow-[0_0_30px_rgba(16,185,129,0.15)]"
        >
          <div className="bg-brand-primary p-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-black font-bold text-xs uppercase tracking-widest">
              <Clock className="w-4 h-4" />
              <span>Limited time offer: 45h 05m 41s</span>
            </div>
          </div>
          <div className="p-6 flex flex-col h-full relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTYsIDE4NSwgMTI5LCAwLjIpIi8+PC9zdmc+')] opacity-50" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-brand-primary font-bold text-lg">Pro</h3>
                <span className="text-[10px] font-mono border border-brand-primary text-brand-primary px-2 py-1 rounded">Free Trial</span>
              </div>
              <div className="mb-2 flex items-end gap-2">
                <span className="text-4xl font-bold text-white">₹0</span>
                <span className="text-2xl font-bold text-brand-muted line-through mb-1">₹1000</span>
              </div>
              <p className="text-brand-muted text-xs mb-1">Free for 14 days. Then ₹1000/month.</p>
              <p className="text-brand-muted text-xs mb-6">Cancel anytime.</p>
              
              <div className="h-px bg-brand-border w-full mb-6" />
              
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3 text-sm text-white">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                  <span>₹2000 Basic usage + Bonus usage</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-white">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                  <span>Unlimited Autocomplete</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-white">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                  <span>SOLO mode included</span>
                </li>
              </ul>
              
              <button className="w-full py-3 bg-brand-primary text-black font-bold text-xs uppercase tracking-widest hover:bg-brand-primary/90 transition-colors rounded shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                Start 14-day Free Trial
              </button>
            </div>
          </div>
        </motion.div>

        {/* CFO+ Plan */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 30 },
            show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.3 } }
          }}
          className="hardware-widget bg-brand-surface/50 border border-brand-border p-6 flex flex-col relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTYsIDE4NSwgMTI5LCAwLjEpIi8+PC9zdmc+')] opacity-50" />
          <div className="relative z-10 flex flex-col h-full">
            <h3 className="text-brand-primary font-bold text-lg mb-4">CFO+</h3>
            <div className="mb-2">
              <span className="text-4xl font-bold text-white">₹1500</span>
            </div>
            <p className="text-brand-muted text-xs mb-1">per month, billed monthly</p>
            <p className="text-brand-muted text-xs mb-6">Everything in Pro, plus:</p>
            
            <div className="h-px bg-brand-border w-full mb-6" />
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-sm text-white">
                <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>3.5x more usage than Pro</span>
              </li>
            </ul>
            
            <button className="w-full py-3 bg-brand-bg border border-brand-border text-white font-bold text-xs uppercase tracking-widest hover:bg-brand-border transition-colors rounded">
              Upgrade plan
            </button>
          </div>
        </motion.div>

        {/* Ultra Plan */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 30 },
            show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.3 } }
          }}
          className="hardware-widget bg-brand-surface/50 border border-brand-border p-6 flex flex-col relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTYsIDE4NSwgMTI5LCAwLjEpIi8+PC9zdmc+')] opacity-50" />
          <div className="relative z-10 flex flex-col h-full">
            <h3 className="text-brand-primary font-bold text-lg mb-4">Ultra</h3>
            <div className="mb-2">
              <span className="text-4xl font-bold text-white">₹10000</span>
            </div>
            <p className="text-brand-muted text-xs mb-1">per month, billed monthly</p>
            <p className="text-brand-muted text-xs mb-6">Everything in CFO+, plus:</p>
            
            <div className="h-px bg-brand-border w-full mb-6" />
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-sm text-white">
                <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>20x more usage than Pro</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white">
                <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>Model early access</span>
              </li>
            </ul>
            
            <button className="w-full py-3 bg-brand-bg border border-brand-border text-white font-bold text-xs uppercase tracking-widest hover:bg-brand-border transition-colors rounded">
              Upgrade plan
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
