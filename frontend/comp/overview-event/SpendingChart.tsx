"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { month: "Jan", spending: 52000, savings: 78000 },
  { month: "Feb", spending: 49000, savings: 81000 },
  { month: "Mar", spending: 58000, savings: 92000 },
  { month: "Apr", spending: 71000, savings: 74000 },
  { month: "May", spending: 65000, savings: 88000 },
  { month: "Jun", spending: 84000, savings: 71000 },
  { month: "Jul", spending: 93000, savings: 69000 },
  { month: "Aug", spending: 89000, savings: 82000 },
];

export default function SpendingChart() {
  return (
    <div className="rounded-3xl bg-white border p-7 shadow-sm">

      <h2 className="text-2xl font-bold text-slate-800">
        Spending vs Savings
      </h2>

      <p className="text-slate-500 mb-6">
        Last 8 months
      </p>

      <div className="h-[360px]">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>

            <defs>

              <linearGradient id="blue" x1="0" y1="0" x2="0" y2="1">

                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.30} />

                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />

              </linearGradient>

              <linearGradient id="cyan" x1="0" y1="0" x2="0" y2="1">

                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.30} />

                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />

              </linearGradient>

            </defs>

            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Area
              dataKey="spending"
              stroke="#06b6d4"
              fill="url(#cyan)"
              strokeWidth={3}
            />

            <Line
              dataKey="savings"
              stroke="#6366f1"
              strokeWidth={3}
              dot={false}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}