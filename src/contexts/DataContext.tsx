import React, { createContext, useContext, useState, ReactNode } from "react";
import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";

export interface Transaction {
  date: string;
  description: string;
  amount: number;
  type: "income" | "expense";
  status: "paid" | "pending";
}

interface BusinessData {
  currentBalance: string;
  avgRevenue: string;
  pendingInvoices: string;
  nextGstDate: string;
  nextGstAmount: string;
  shortfallGap: string;
  shortfallDate: string;
  isDataConnected: boolean;
  transactions: Transaction[];
}

interface DataContextType {
  data: BusinessData;
  connectData: (method: "bank" | "csv", file?: File) => Promise<void>;
  processTransactions: (transactions: Transaction[]) => void;
}

const initialData: BusinessData = {
  currentBalance: "₹0",
  avgRevenue: "₹0",
  pendingInvoices: "₹0",
  nextGstDate: "--",
  nextGstAmount: "₹0",
  shortfallGap: "₹0",
  shortfallDate: "--",
  isDataConnected: false,
  transactions: [],
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<BusinessData>(initialData);

  const processTransactions = (transactions: Transaction[]) => {
    if (transactions.length === 0) return;

    const paidIncome = transactions.filter(t => t.type === "income" && t.status === "paid");
    const paidExpenses = transactions.filter(t => t.type === "expense" && t.status === "paid");
    const pendingIncome = transactions.filter(t => t.type === "income" && t.status === "pending");

    const totalIncome = paidIncome.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = paidExpenses.reduce((sum, t) => sum + t.amount, 0);
    const totalPending = pendingIncome.reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    // Calculate average monthly revenue based on actual date range
    const dates = transactions.map(t => parseISO(t.date));
    const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
    const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));
    
    // Difference in months (at least 1)
    const months = Math.max(1, (maxDate.getFullYear() - minDate.getFullYear()) * 12 + (maxDate.getMonth() - minDate.getMonth()) + 1);
    const avgRev = totalIncome / months;

    // GST Calculation (18% of income)
    const gstAmount = totalIncome * 0.18;
    
    // Shortfall logic: If balance is less than 50k, we flag a gap
    const shortfall = balance < 50000 ? 50000 - balance : 0;
    
    // Find the date where balance might dip (mocked for demo)
    const shortfallDate = shortfall > 0 ? format(new Date(maxDate.getTime() + 7 * 24 * 60 * 60 * 1000), "MMMM do") : "--";

    setData({
      currentBalance: new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(balance),
      avgRevenue: new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(avgRev),
      pendingInvoices: new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(totalPending),
      nextGstDate: "20 " + format(new Date(), "MMM"),
      nextGstAmount: new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(gstAmount),
      shortfallGap: new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(shortfall),
      shortfallDate,
      isDataConnected: true,
      transactions,
    });
  };

  const connectData = async (method: "bank" | "csv", file?: File) => {
    if (method === "bank") {
      // Simulate Bank API with more realistic data
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const mockTransactions: Transaction[] = [
        { date: "2024-03-01", description: "Zomato Sales Payout", amount: 45000, type: "income", status: "paid" },
        { date: "2024-03-05", description: "Rent Payment", amount: 15000, type: "expense", status: "paid" },
        { date: "2024-03-10", description: "Invoice #102 - Pending", amount: 22000, type: "income", status: "pending" },
        { date: "2024-03-15", description: "Inventory Restock", amount: 30000, type: "expense", status: "paid" },
        { date: "2024-03-20", description: "Swiggy Sales Payout", amount: 60000, type: "income", status: "paid" },
        { date: "2024-03-22", description: "Electricity Bill", amount: 4500, type: "expense", status: "paid" },
        { date: "2024-03-25", description: "Staff Salaries", amount: 55000, type: "expense", status: "paid" },
      ];
      processTransactions(mockTransactions);
    }
  };

  return (
    <DataContext.Provider value={{ data, connectData, processTransactions }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
