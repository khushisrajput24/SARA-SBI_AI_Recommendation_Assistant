"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";


import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import {
  TrendingUp,
  Wallet,
  IndianRupee,
  Home,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function Page() {
   const router = useRouter();

  const [sipIncrease, setSipIncrease] = useState(2000);

  const [salaryGrowth, setSalaryGrowth] = useState(8);

  const [expenseReduction, setExpenseReduction] = useState(5);

  const [loan, setLoan] = useState(false);

  const [selectedScenario, setSelectedScenario] =
  useState<"current" | "sip" | "loan">("current");
  

  const graphData = [
    {
      year: "2026",
      current: 5,
      sip: 5,
      loan: 5,
    },
    {
      year: "2028",
      current: 34,
      sip: 46,
      loan: 24,
    },
    {
      year: "2030",
      current: 91,
      sip: 126,
      loan: 63,
    },
    {
      year: "2032",
      current: 146,
      sip: 188,
      loan: 101,
    },
    {
      year: "2034",
      current: 201,
      sip: 280,
      loan: 151,
    },
    {
      year: "2036",
      current: 285,
      sip: 374,
      loan: 223,
    },
    {
      year: "2038",
      current: 338,
      sip: 456,
      loan: 274,
    },
    {
      year: "2040",
      current: 402,
      sip: 562,
      loan: 325,
    },
  ];

  const scenarios = [
    {
      title: "Current Lifestyle",
      color: "blue",
      home: "2032",
      retirement: "₹3.8 Cr",
      passive: "₹1.5L",
      risk: "Moderate",
      networth: "₹2.3 Cr",
      description:
        "Continue your current savings and spending pattern.",
    },

    {
      title: "Increase SIP",
      color: "green",
      home: "2030",
      retirement: "₹5.4 Cr",
      passive: "₹2.2L",
      risk: "Low",
      networth: "₹3.7 Cr",
      description:
        "Increase your monthly SIP investment by ₹2,000.",
    },

    {
      title: "Take Car Loan",
            color: "orange",
      home: "2034",
      retirement: "₹3.2 Cr",
      passive: "₹1.2L",
      risk: "High",
      networth: "₹1.9 Cr",
      description:
        "Finance a new vehicle and observe its long-term impact.",
    },
  ];

  return (

    <div className="min-h-screen bg-slate-50 p-8">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
      >

        <h1 className="text-4xl font-bold text-slate-900">

          Financial Future Simulator

        </h1>

        <p className="mt-2 text-slate-500 text-lg">
          Choose Your Financial Future
          <br></br>

          See how today's decisions affect tomorrow — Alternate Future Simulation Engine

        </p>

      </motion.div>

      {/* Graph */}

      <motion.div

        initial={{
          opacity: 0,
          y: 30,
        }}

        animate={{
          opacity: 1,
          y: 0,
        }}

        transition={{
          delay: 0.2,
        }}

        className="mt-12 rounded-3xl border bg-white p-8 shadow-sm"

      >

        <div className="flex items-center gap-3 mb-8">

          <TrendingUp className="text-blue-600" />

          <div>

            <h2 className="text-2xl font-bold">

              Future Net Worth Comparison

            </h2>

            <p className="text-slate-500">

              Compare multiple financial decisions over time.

            </p>

          </div>

        </div>

        <ResponsiveContainer
          width="100%"
          height={420}
        >

          <LineChart data={graphData}>

            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="year" />

            <YAxis />

            <Tooltip
              contentStyle={{
                borderRadius: 16,
                border: "none",
                boxShadow:
                  "0 10px 25px rgba(0,0,0,0.12)",
              }}
            />

            <Legend />

            <Line
            type="monotone"
            dataKey="current"
            stroke="#2563eb"
            strokeWidth={
              selectedScenario === "current" ? 6 : 2
            }
            opacity={
              selectedScenario === "current" ? 1 : 0.25
            }
            dot={{
              r: selectedScenario === "current" ? 6 : 3,
            }}
            activeDot={{
              r: 8,
            }}
            name="Current Lifestyle"
          />

            <Line
              type="monotone"
              dataKey="sip"
              stroke="#10b981"
              strokeWidth={
                selectedScenario === "sip" ? 6 : 2
              }
              opacity={
                selectedScenario === "sip" ? 1 : 0.25
              }
              dot={{
                r: selectedScenario === "sip" ? 6 : 3,
              }}
              activeDot={{
                r: 8,
              }}
              name="Increase SIP ₹2000/mo"
            />

            <Line
              type="monotone"
              dataKey="loan"
              stroke="#f59e0b"
              strokeWidth={
                selectedScenario === "loan" ? 6 : 2
              }
              opacity={
                selectedScenario === "loan" ? 1 : 0.25
              }
              dot={{
                r: selectedScenario === "loan" ? 6 : 3,
              }}
              activeDot={{
                r: 8,
              }}
              name="Take Car Loan"
            />

          </LineChart>

        </ResponsiveContainer>

      </motion.div>
            {/* Scenario Cards */}

      <div className="grid lg:grid-cols-3 gap-6 mt-12">

        {scenarios.map((scenario, index) => (

        <motion.div
            key={index}
            onClick={() => {

                if (scenario.color === "blue")
                    setSelectedScenario("current");

                if (scenario.color === "green")
                    setSelectedScenario("sip");

                if (scenario.color === "orange")
                    setSelectedScenario("loan");

            }}
            whileHover={{
                y:-8,
                scale:1.02
            }}
            transition={{
              duration: 0.25,
            }}
            className={`cursor-pointer rounded-3xl border bg-white shadow-sm p-7 transition-all duration-300

          ${
            selectedScenario === "current" && scenario.color === "blue"
              ? "ring-4 ring-blue-400 border-blue-600"
              : selectedScenario === "sip" && scenario.color === "green"
              ? "ring-4 ring-green-400 border-green-600"
              : selectedScenario === "loan" && scenario.color === "orange"
              ? "ring-4 ring-orange-400 border-orange-600"
              : scenario.color === "green"
              ? "border-green-500"
              : scenario.color === "orange"
              ? "border-orange-500"
              : "border-blue-500"
          }`}
          >

            <div className="flex justify-between items-center">

              <h2 className="text-xl font-bold">

                {scenario.title}

              </h2>

              {scenario.color === "green" && (

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">

                  Recommended

                </span>

              )}

            </div>

            <p className="mt-3 text-sm text-slate-500">

              {scenario.description}

            </p>

            <div className="mt-8 space-y-5">

              <div className="flex justify-between">

                <span className="text-slate-500">

                  Home Purchase

                </span>

                <span className="font-bold">

                  {scenario.home}

                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-500">

                  Retirement Corpus

                </span>

                <span className="font-bold">

                  {scenario.retirement}

                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-500">

                  Passive Income

                </span>

                <span className="font-bold">

                  {scenario.passive}

                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-500">

                  Risk

                </span>

                <span
                  className={`font-bold ${
                    scenario.risk === "Low"
                      ? "text-green-600"
                      : scenario.risk === "Moderate"
                      ? "text-blue-600"
                      : "text-red-600"
                  }`}
                >

                  {scenario.risk}

                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-500">

                  Net Worth

                </span>

                <span className="text-xl font-bold text-blue-600">

                  {scenario.networth}

                </span>

              </div>

            </div>

            <button
              className={`mt-8 w-full rounded-xl py-3 text-white font-semibold transition ${
                scenario.color === "green"
                  ? "bg-green-600 hover:bg-green-700"
                  : scenario.color === "orange"
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >

              Choose Plan

            </button>

          </motion.div>

        ))}

      </div>

      {/* AI Insight */}

      <motion.div

        initial={{
          opacity: 0,
          y: 30,
        }}

        whileInView={{
          opacity: 1,
          y: 0,
        }}

        viewport={{
          once: true,
        }}

        className="mt-12 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white"

      >

        <div className="flex items-start justify-between">

      <div className="flex items-start gap-4">

        <Sparkles size={36} className="mt-1" />

        <div>

          <h2 className="text-2xl font-bold">
            AI Financial Insight
          </h2>

          <p className="mt-1 opacity-90">
            Personalized recommendation generated from your SBI profile.
          </p>

        </div>

      </div>

      <button
        onClick={() => router.push("/advisor")}
        className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-md transition hover:bg-blue-50"
      >
        Talk to AI Advisor
      </button>

    </div>

        <div className="mt-8 grid lg:grid-cols-3 gap-6">

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

            <Wallet className="mb-3" />

            <h3 className="font-semibold">

              Increase SIP

            </h3>

            <p className="mt-2 text-sm opacity-90">

              Investing an additional ₹2,000 every month could increase your
              retirement corpus by nearly ₹1.6 Crores.

            </p>

          </div>

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

            <ShieldCheck className="mb-3" />

            <h3 className="font-semibold">

              Maintain Low Risk

            </h3>

            <p className="mt-2 text-sm opacity-90">

              Your current investment pattern keeps your financial risk low
              while maximizing long-term returns.

            </p>

          </div>

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

            <Home className="mb-3" />

            <h3 className="font-semibold">

              Home Goal

            </h3>

            <p className="mt-2 text-sm opacity-90">

              Avoid unnecessary loans to purchase your dream home almost
              two years earlier.

            </p>

          </div>

        </div>

      </motion.div>

    </div>

  );

}