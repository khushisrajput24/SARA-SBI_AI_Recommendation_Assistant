"use client";

import { motion } from "framer-motion";

export default function WelcomeHeader() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: .45,
      }}
      className="rounded-3xl overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-lg"
    >
      <div className="flex items-center justify-between">

        <div>

          <div className="mb-4 flex items-center gap-3">

            <div className="rounded-xl bg-white/20 p-3">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
              >
                <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z" />
                <path d="M12 14l1.5 4.5L18 20l-4.5 1.5L12 26l-1.5-4.5L6 20l4.5-1.5L12 14z" />
              </svg>
            </div>

            <span className="rounded-full bg-white/20 px-4 py-1 text-sm">
              AI Event Prediction
            </span>

          </div>

          <h1 className="text-4xl font-bold">
            Financial Life Event Forecast
          </h1>

          <p className="mt-3 max-w-3xl text-blue-100 leading-7">
            Using SBI transaction behaviour,
            savings trends,
            spending patterns,
            recurring deposits
            and investment activity,
            our AI predicts future financial milestones
            and recommends the most suitable SBI products.
          </p>

        </div>

      </div>
    </motion.div>
  );
}