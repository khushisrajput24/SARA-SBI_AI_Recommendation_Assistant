"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { usePredictionStore } from "@/store/predictionStore";

export default function SpendingChart() {

  const prediction = usePredictionStore(
    (state) => state.prediction
  );

  if (!prediction) {
    return (
      <div className="flex h-[320px] items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-sm">
        <p className="text-slate-500">
          Waiting for spending analysis...
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-6">

        <h3 className="text-xl font-bold text-slate-800">
          Spending Trend
        </h3>

        <p className="text-sm text-slate-500">
          Monthly transaction behaviour
        </p>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <AreaChart data={prediction.spendingTrend}>

          <defs>

            <linearGradient
              id="gradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#2563EB"
                stopOpacity={0.45}
              />

              <stop
                offset="100%"
                stopColor="#2563EB"
                stopOpacity={0}
              />

            </linearGradient>

          </defs>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Area
            dataKey="amount"
            type="monotone"
            stroke="#2563EB"
            strokeWidth={3}
            fill="url(#gradient)"
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );

}