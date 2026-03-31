import React, { useState } from "react";
import { 
  LayoutDashboard, 
  MessageSquare, 
  BarChart3, 
  Bell, 
  Settings, 
  LogOut,
  Menu,
  X,
  PieChart,
  IndianRupee,
  HelpCircle,
  Languages,
  TrendingUp
} from "lucide-react";
import { Dashboard } from "./components/Dashboard";
import { Chat } from "./components/Chat";
import { KeyFeatures } from "./components/KeyFeatures";
import { Benchmarks } from "./components/Benchmarks";
import { Scenarios } from "./components/Scenarios";
import { Alerts } from "./components/Alerts";
import { Pricing } from "./components/Pricing";
import { InstallPWA } from "./components/InstallPWA";
import { LandingPage } from "./components/LandingPage";
import { SplashScreen } from "./components/SplashScreen";
import { cn } from "./lib/utils";
import { useLanguage, Language } from "./contexts/LanguageContext";
import { AnimatePresence, motion } from "motion/react";

type View = "dashboard" | "chat" | "benchmarks" | "alerts" | "features" | "scenarios" | "pricing";

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [chatInitialMessage, setChatInitialMessage] = useState<string | undefined>();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Default closed on mobile
  const { language, setLanguage, t } = useLanguage();
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  const languages: Language[] = [
    "English", "Hindi", "Marathi", "Tamil", "Telugu", 
    "Bengali", "Gujarati", "Kannada", "Malayalam", "Punjabi"
  ];

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {!showSplash && showLanding ? (
        <LandingPage onEnterApp={() => setShowLanding(false)} />
      ) : !showSplash && !showLanding ? (
        <div className="flex h-screen bg-brand-bg text-brand-ink font-sans overflow-hidden grid-pattern relative">
          <div className="scanline pointer-events-none" />
          
          {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <aside className={cn(
          "bg-brand-surface border-r border-brand-border transition-all duration-300 flex flex-col z-40",
          "fixed inset-y-0 left-0 lg:relative lg:translate-x-0",
          isSidebarOpen ? "w-64 translate-x-0" : "w-64 -translate-x-full lg:w-16 lg:translate-x-0"
        )}>
          <div className={cn(
            "p-6 flex items-center gap-3 border-b border-brand-border bg-brand-bg/50 transition-all duration-300",
            !isSidebarOpen && "lg:p-3 lg:justify-center"
          )}>
            <div className="w-10 h-10 logo-gradient rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(147,51,234,0.3)] shrink-0">
            <div className="flex items-end gap-0.5 h-5">
              <div className="w-1 bg-white/40 h-2 rounded-t-sm" />
              <div className="w-1 bg-white/60 h-3 rounded-t-sm" />
              <div className="w-1 bg-white/80 h-4 rounded-t-sm" />
              <div className="w-1 bg-white h-5 rounded-t-sm" />
            </div>
          </div>
          {isSidebarOpen && (
            <div className="flex flex-col">
              <span className="text-xs font-bold tracking-[0.3em] text-white uppercase italic leading-none">nexcash</span>
              <span className="text-[8px] font-mono text-brand-primary uppercase tracking-widest mt-1 opacity-50">v3.1.2_STABLE</span>
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          <NavItem 
            icon={LayoutDashboard} 
            label={t("dashboard")} 
            active={activeView === "dashboard"} 
            onClick={() => setActiveView("dashboard")}
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            icon={MessageSquare} 
            label={t("chat")} 
            active={activeView === "chat"} 
            onClick={() => setActiveView("chat")}
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            icon={BarChart3} 
            label={t("benchmarks")} 
            active={activeView === "benchmarks"} 
            onClick={() => setActiveView("benchmarks")}
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            icon={TrendingUp} 
            label="Scenarios" 
            active={activeView === "scenarios"} 
            onClick={() => setActiveView("scenarios")}
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            icon={Bell} 
            label={t("alerts")} 
            active={activeView === "alerts"} 
            onClick={() => setActiveView("alerts")}
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            icon={HelpCircle} 
            label="Features" 
            active={activeView === "features"} 
            onClick={() => setActiveView("features")}
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            icon={IndianRupee} 
            label="Pricing" 
            active={activeView === "pricing"} 
            onClick={() => setActiveView("pricing")}
            collapsed={!isSidebarOpen}
          />
        </nav>

        <div className="p-3 border-t border-brand-border space-y-1">
          <InstallPWA collapsed={!isSidebarOpen} />
          <NavItem icon={Settings} label={t("settings")} collapsed={!isSidebarOpen} />
          <NavItem icon={LogOut} label={t("logout")} collapsed={!isSidebarOpen} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top Header */}
        <header className="h-14 border-b border-brand-border bg-brand-surface/80 backdrop-blur-md flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1.5 hover:bg-brand-border rounded transition-colors text-brand-muted hover:text-white"
            >
              {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            
            {/* Language Selector */}
            <div className="relative">
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-2 px-3 py-1 bg-brand-border/50 border border-brand-border rounded text-[10px] font-bold uppercase tracking-widest text-brand-muted hover:text-white transition-colors"
              >
                <Languages className="w-3 h-3" />
                {language}
              </button>
              
              {isLangMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-40 bg-brand-surface border border-brand-border rounded shadow-2xl py-1 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        setIsLangMenuOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-border transition-colors",
                        language === lang ? "text-brand-primary" : "text-brand-muted"
                      )}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

            <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-2 sm:px-3 py-1 bg-brand-primary/5 border border-brand-primary/20 rounded-full">
              <motion.div 
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.8, 0.4, 0.8]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-1.5 h-1.5 rounded-full bg-brand-primary shadow-[0_0_8px_rgba(16,185,129,0.8)]" 
              />
              <span className="text-[8px] sm:text-[9px] font-mono text-brand-primary uppercase tracking-[0.1em] sm:tracking-[0.2em] font-bold truncate max-w-[60px] sm:max-w-none">
                <span className="hidden sm:inline">System_</span>Heartbeat
              </span>
            </div>
            <div className="text-right hidden sm:block">
              <div className="text-[10px] font-bold uppercase tracking-widest text-white">Priya's Restaurant</div>
              <div className="text-[8px] text-brand-muted font-mono uppercase tracking-[0.2em] opacity-80">MUM-RETAIL-042</div>
            </div>
            <div className="w-8 h-8 rounded border border-brand-border bg-brand-bg flex items-center justify-center group cursor-pointer hover:border-brand-primary transition-colors">
              <span className="text-brand-muted group-hover:text-brand-primary font-bold text-[10px] uppercase">PR</span>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10">
          <div className="max-w-7xl mx-auto h-full">
            {activeView === "dashboard" && (
              <Dashboard 
                onNavigate={(view, message) => {
                  if (message) setChatInitialMessage(message);
                  setActiveView(view);
                }} 
              />
            )}
            {activeView === "chat" && <Chat initialMessage={chatInitialMessage} />}
            {activeView === "features" && <KeyFeatures />}
            {activeView === "benchmarks" && <Benchmarks />}
            {activeView === "scenarios" && <Scenarios />}
            {activeView === "alerts" && <Alerts />}
            {activeView === "pricing" && <Pricing />}
          </div>
        </div>
      </main>
    </div>
    ) : null}
    </>
  );
}

function NavItem({ icon: Icon, label, active, onClick, collapsed }: any) {
  return (
    <motion.button
      whileHover={{ x: collapsed ? 0 : 4, scale: collapsed ? 1.1 : 1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded transition-all duration-200 group relative",
        collapsed && "justify-center px-0",
        active 
          ? "bg-brand-primary/10 text-brand-primary" 
          : "text-brand-muted hover:bg-brand-border/50 hover:text-white"
      )}
    >
      {active && (
        <motion.div 
          layoutId="activeNav"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-brand-primary rounded-r shadow-[0_0_8px_rgba(16,185,129,0.5)]" 
        />
      )}
      <Icon className={cn("w-4 h-4 shrink-0", active ? "text-brand-primary" : "group-hover:text-brand-primary")} />
      {!collapsed && <span className="text-[11px] font-bold uppercase tracking-widest truncate">{label}</span>}
    </motion.button>
  );
}
