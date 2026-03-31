import React, { useMemo } from "react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { format, parseISO, startOfWeek, addDays, isSameDay } from "date-fns";
import { useData } from "../contexts/DataContext";

export function ForecastChart({ days = 30 }: { days?: 30 | 60 | 90 }) {
  const { data } = useData();

  const chartData = useMemo(() => {
    const numWeeks = days === 30 ? 6 : days === 60 ? 10 : 14;
    const actualWeeks = days === 30 ? 4 : days === 60 ? 6 : 8;

    if (!data.isDataConnected || data.transactions.length === 0) {
      return Array.from({ length: numWeeks }).map((_, i) => ({
        name: `Week ${i + 1}`,
        cash: 0,
        forecast: 0,
      }));
    }

    // Sort transactions by date
    const sorted = [...data.transactions].sort((a, b) => 
      parseISO(a.date).getTime() - parseISO(b.date).getTime()
    );

    if (sorted.length === 0) return [];

    const firstDate = parseISO(sorted[0].date);
    const lastDate = parseISO(sorted[sorted.length - 1].date);
    
    // Generate weekly data points
    const points = [];
    let currentDate = startOfWeek(firstDate);
    let runningBalance = 0;

    for (let i = 0; i < numWeeks; i++) {
      const weekEnd = addDays(currentDate, 6);
      
      // Calculate balance for this week
      const weekTransactions = sorted.filter(t => {
        const d = parseISO(t.date);
        return d >= currentDate && d <= weekEnd;
      });

      const weekIncome = weekTransactions
        .filter(t => t.type === "income" && t.status === "paid")
        .reduce((sum, t) => sum + t.amount, 0);
      const weekExpenses = weekTransactions
        .filter(t => t.type === "expense" && t.status === "paid")
        .reduce((sum, t) => sum + t.amount, 0);

      runningBalance += (weekIncome - weekExpenses);

      const isFuture = currentDate > lastDate;
      
      // Adjust mock forecast based on timeframe
      const forecastMultiplier = days === 30 ? 15000 : days === 60 ? 12000 : 10000;

      points.push({
        name: format(currentDate, "MMM d"),
        cash: isFuture ? undefined : runningBalance,
        forecast: runningBalance + (isFuture ? forecastMultiplier * (i - actualWeeks + 1) : 0),
      });

      currentDate = addDays(currentDate, 7);
    }

    return points;
  }, [data.isDataConnected, data.transactions, days]);

  return (
    <div className="h-[300px] w-full relative">
      {!data.isDataConnected && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-brand-surface/40 backdrop-blur-[2px] rounded-xl">
          <p className="text-sm text-slate-400 font-medium bg-brand-bg/80 px-4 py-2 rounded-full border border-brand-border">
            Connect data to generate forecast
          </p>
        </div>
      )}
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.05} />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
          <XAxis
            dataKey="name"
            stroke="#475569"
            fontSize={9}
            tickLine={false}
            axisLine={false}
            dy={10}
            style={{ fontFamily: 'var(--font-mono)' }}
          />
          <YAxis
            stroke="#475569"
            fontSize={9}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `₹${Math.round(value / 1000)}K`}
            style={{ fontFamily: 'var(--font-mono)' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#151619",
              border: "1px solid #334155",
              borderRadius: "4px",
              color: "#94A3B8",
              fontSize: "10px",
              fontFamily: 'var(--font-mono)',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
            }}
            itemStyle={{ color: "#10B981", padding: 0 }}
            cursor={{ stroke: '#334155', strokeWidth: 1 }}
            formatter={(value: any) => [`₹${new Intl.NumberFormat("en-IN").format(value)}`, "VAL"]}
          />
          <Area
            type="monotone"
            dataKey="cash"
            stroke="#10B981"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorCash)"
            connectNulls
            filter="url(#glow)"
            animationDuration={1500}
          />
          <Area
            type="monotone"
            dataKey="forecast"
            stroke="#3B82F6"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            fillOpacity={1}
            fill="url(#colorForecast)"
            animationDuration={2000}
          />
          {/* Confidence Interval Area */}
          <Area
            type="monotone"
            dataKey="forecast"
            stroke="none"
            fill="url(#colorConfidence)"
            fillOpacity={0.3}
            baseLine={0}
            animationDuration={2500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
