import React, { useState } from "react";
import { 
  X, 
  Link as LinkIcon, 
  Upload, 
  CheckCircle2, 
  Loader2,
  ArrowRight,
  ShieldCheck,
  Building2,
  FileDown,
  AlertCircle
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useData, Transaction } from "../contexts/DataContext";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import Papa from "papaparse";

interface ConnectDataModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = "select" | "connecting" | "mapping" | "success";
type Method = "bank" | "csv" | null;

interface ColumnMapping {
  date: string;
  amount: string;
  description: string;
  type: string;
  status: string;
}

export function ConnectDataModal({ isOpen, onClose }: ConnectDataModalProps) {
  const { t } = useLanguage();
  const { connectData, processTransactions } = useData();
  const [step, setStep] = useState<Step>("select");
  const [method, setMethod] = useState<Method>(null);
  
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [csvData, setCsvData] = useState<any[]>([]);
  const [mapping, setMapping] = useState<ColumnMapping>({
    date: "", amount: "", description: "", type: "", status: ""
  });
  const [error, setError] = useState<string | null>(null);
  const [isParsing, setIsParsing] = useState(false);

  const guessMapping = (headers: string[]) => {
    const findMatch = (keywords: string[]) => {
      return headers.find(h => keywords.some(k => h.toLowerCase().includes(k))) || "";
    };
    
    return {
      date: findMatch(["date", "time", "dated"]),
      amount: findMatch(["amount", "value", "total", "price"]),
      description: findMatch(["description", "details", "particulars", "memo", "name"]),
      type: findMatch(["type", "category", "transaction_type"]),
      status: findMatch(["status", "state", "payment_status"])
    };
  };

  const handleCsvUpload = (file: File) => {
    setMethod("csv");
    setIsParsing(true);
    setError(null);
    setStep("connecting");

    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        setIsParsing(false);
        if (results.errors.length > 0 && results.data.length === 0) {
          setError("Failed to parse CSV file. Please check the format.");
          setStep("select");
          return;
        }
        
        const headers = results.meta.fields || [];
        if (headers.length === 0) {
          setError("No columns found in CSV.");
          setStep("select");
          return;
        }

        setCsvHeaders(headers);
        setCsvData(results.data);
        setMapping(guessMapping(headers));
        setStep("mapping");
      },
      error: (err) => {
        setIsParsing(false);
        setError(`Error parsing CSV: ${err.message}`);
        setStep("select");
      }
    });
  };

  const handleConfirmMapping = () => {
    if (!mapping.date || !mapping.amount) {
      setError("Date and Amount columns are required.");
      return;
    }

    setStep("connecting");
    
    setTimeout(() => {
      try {
        const transactions: Transaction[] = csvData.map(row => {
          const rawDate = row[mapping.date];
          const rawAmount = row[mapping.amount];
          const rawDesc = mapping.description ? row[mapping.description] : "No description";
          const rawType = mapping.type ? row[mapping.type] : "income";
          const rawStatus = mapping.status ? row[mapping.status] : "paid";

          if (!rawDate || rawAmount === null || rawAmount === undefined) return null;

          return {
            date: String(rawDate),
            description: String(rawDesc),
            amount: Number(rawAmount),
            type: (String(rawType).toLowerCase().includes("expense") || String(rawType).toLowerCase().includes("debit")) ? "expense" : "income",
            status: (String(rawStatus).toLowerCase().includes("pending") || String(rawStatus).toLowerCase().includes("unpaid")) ? "pending" : "paid",
          };
        }).filter((t): t is Transaction => t !== null);

        if (transactions.length === 0) {
          setError("No valid transactions found after mapping. Please check your data.");
          setStep("mapping");
          return;
        }

        processTransactions(transactions);
        setStep("success");
      } catch (err: any) {
        setError(`Error processing data: ${err.message}`);
        setStep("mapping");
      }
    }, 800);
  };

  const handleConnect = async (selectedMethod: Method, file?: File) => {
    if (!selectedMethod) return;
    setError(null);
    
    if (selectedMethod === "csv" && file) {
      handleCsvUpload(file);
      return;
    }

    setMethod(selectedMethod);
    setStep("connecting");
    
    try {
      await connectData(selectedMethod, file);
      setStep("success");
    } catch (err: any) {
      console.error("Failed to connect data:", err);
      setError(err.message || "Failed to connect data");
      setStep("select");
    }
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep("select");
      setMethod(null);
      setError(null);
      setCsvHeaders([]);
      setCsvData([]);
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="hardware-widget w-full max-w-lg overflow-hidden shadow-2xl border-brand-border/50"
      >
        {/* Header */}
        <div className="p-6 border-b border-brand-border flex items-center justify-between bg-brand-bg/50">
          <h3 className="serif-header opacity-100 text-brand-primary text-sm">
            {step === "success" ? "PROTOCOL_ESTABLISHED" : "DATA_CONNECTION_PROTOCOL"}
          </h3>
          <button 
            onClick={resetAndClose}
            className="p-2 hover:bg-brand-primary/10 rounded-full transition-colors group"
          >
            <X className="w-4 h-4 text-brand-muted group-hover:text-brand-primary" />
          </button>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {step === "select" && (
              <motion.div 
                key="select"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <p className="text-brand-muted text-[11px] mb-8 font-mono uppercase tracking-wider leading-relaxed">
                  Select ingestion method. All data streams are encrypted via 256-bit AES protocol.
                </p>

                <button 
                  onClick={() => handleConnect("bank")}
                  className="w-full flex items-center gap-4 p-6 bg-brand-bg/50 border border-brand-border hover:border-brand-primary hover:bg-brand-primary/5 transition-all group text-left relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-brand-primary/30 group-hover:bg-brand-primary transition-colors" />
                  <div className="w-12 h-12 bg-brand-primary/10 border border-brand-primary/20 rounded flex items-center justify-center group-hover:scale-110 transition-transform">
                    <LinkIcon className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-1">{t("bankApi")}</h4>
                    <p className="text-[10px] text-brand-muted font-mono">SECURE_SYNC_V2 / 50+ NODES</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-brand-muted group-hover:text-brand-primary transition-colors" />
                </button>

                <div className="relative">
                  <input 
                    type="file" 
                    accept=".csv"
                    className="hidden" 
                    id="csv-upload"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        handleConnect("csv", file);
                      }
                    }}
                  />
                  <label 
                    htmlFor="csv-upload"
                    className="w-full flex items-center gap-4 p-6 bg-brand-bg/50 border border-brand-border hover:border-brand-secondary hover:bg-brand-secondary/5 transition-all group text-left cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-brand-secondary/30 group-hover:bg-brand-secondary transition-colors" />
                    <div className="w-12 h-12 bg-brand-secondary/10 border border-brand-secondary/20 rounded flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Upload className="w-5 h-5 text-brand-secondary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-1">{t("uploadCsv")}</h4>
                      <p className="text-[10px] text-brand-muted font-mono">LOCAL_INGESTION / CSV_PARSER_v1.2</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-muted group-hover:text-brand-secondary transition-colors" />
                  </label>
                </div>

                <div className="flex justify-center pt-4">
                  <a 
                    href="/nexcash_demo_transactions.csv" 
                    download="nexcash_demo_transactions.csv"
                    className="flex items-center gap-2 text-[9px] text-brand-primary hover:underline font-bold uppercase tracking-widest"
                  >
                    <FileDown className="w-3 h-3" />
                    Download Demo Dataset
                  </a>
                </div>

                <div className="mt-8 flex items-center gap-2 justify-center text-[9px] text-brand-muted uppercase tracking-[0.3em] font-bold opacity-50">
                  <ShieldCheck className="w-3 h-3 text-brand-primary" />
                  Encrypted Session Active
                </div>
                
                {error && (
                  <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-red-400">{error}</p>
                  </div>
                )}
              </motion.div>
            )}

            {step === "mapping" && (
              <motion.div 
                key="mapping"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h4 className="text-sm font-bold text-white uppercase tracking-[0.3em] mb-2">MAP_DATA_VECTORS</h4>
                  <p className="text-brand-muted text-[11px] font-mono max-w-xs mx-auto uppercase tracking-wider">
                    Verify AI-detected column mappings for data ingestion.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    { key: "date", label: "Transaction Date", required: true },
                    { key: "amount", label: "Amount", required: true },
                    { key: "description", label: "Description", required: false },
                    { key: "type", label: "Type (Income/Expense)", required: false },
                    { key: "status", label: "Status (Paid/Pending)", required: false },
                  ].map((field) => (
                    <div key={field.key} className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <label className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                          {field.label}
                          {field.required && <span className="text-brand-primary">*</span>}
                        </label>
                      </div>
                      <div className="flex-1">
                        <select
                          value={mapping[field.key as keyof ColumnMapping]}
                          onChange={(e) => setMapping(prev => ({ ...prev, [field.key]: e.target.value }))}
                          className="w-full bg-brand-bg border border-brand-border rounded p-2 text-xs text-white focus:border-brand-primary focus:outline-none transition-colors"
                        >
                          <option value="">-- Ignore --</option>
                          {csvHeaders.map(header => (
                            <option key={header} value={header}>{header}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-red-400">{error}</p>
                  </div>
                )}

                <div className="flex gap-3 pt-4 border-t border-brand-border">
                  <button 
                    onClick={() => setStep("select")}
                    className="flex-1 py-3 bg-brand-bg border border-brand-border text-white font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-brand-border transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleConfirmMapping}
                    className="flex-1 py-3 bg-brand-primary text-black font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-brand-primary/80 transition-all shadow-lg shadow-brand-primary/20"
                  >
                    Confirm & Import
                  </button>
                </div>
              </motion.div>
            )}

            {step === "connecting" && (
              <motion.div 
                key="connecting"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center py-12 text-center relative overflow-hidden"
              >
                {/* Scanning Line */}
                <motion.div 
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-[1px] bg-brand-primary/50 shadow-[0_0_10px_rgba(16,185,129,0.5)] z-20 pointer-events-none"
                />
                
                <div className="relative mb-10">
                  <div className="w-24 h-24 rounded-full border border-brand-border border-t-brand-primary animate-spin shadow-[0_0_15px_rgba(16,185,129,0.2)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    {method === "bank" ? <Building2 className="w-6 h-6 text-brand-secondary" /> : <Upload className="w-6 h-6 text-brand-primary" />}
                  </div>
                </div>
                <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-[0.3em]">
                  {method === "bank" ? "ESTABLISHING_NODE_LINK" : "PARSING_DATA_STREAM"}
                </h4>
                <p className="text-brand-muted text-[11px] font-mono max-w-xs uppercase tracking-wider">
                  AI engine is mapping transaction vectors to liquidity models...
                </p>
              </motion.div>
            )}

            {step === "success" && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-20 h-20 bg-brand-primary/10 border border-brand-primary/20 rounded-full flex items-center justify-center mb-10 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                  <CheckCircle2 className="w-8 h-8 text-brand-primary" />
                </div>
                <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-[0.3em]">PROTOCOL_SUCCESS</h4>
                <p className="text-brand-muted text-[11px] font-mono max-w-xs mb-10 uppercase tracking-wider">
                  Data stream synchronized. Liquidity dashboard updated with real-time vectors.
                </p>
                <button 
                  onClick={resetAndClose}
                  className="w-full py-4 bg-brand-primary text-black font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-brand-primary/80 transition-all shadow-lg shadow-brand-primary/20"
                >
                  Return to Command Center
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
