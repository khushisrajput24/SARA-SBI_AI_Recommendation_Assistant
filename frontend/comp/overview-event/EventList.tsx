"use client";

import { Home, Heart, GraduationCap, Car, Plane } from "lucide-react";
import { motion } from "framer-motion";

import { usePredictionStore } from "@/store/predictionStore";

const icons: Record<string, any> = {
  "Home Purchase": Home,
  Marriage: Heart,
  Education: GraduationCap,
  "Vehicle Purchase": Car,
  Travel: Plane,
};

export default function EventList() {
  const prediction = usePredictionStore(
    (state) => state.prediction
  );

  const selectedEvent = usePredictionStore(
    (state) => state.selectedEvent
  );

  const selectEvent = usePredictionStore(
    (state) => state.selectEvent
  );

  if (!prediction) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-center text-slate-500">
          Waiting for Event Prediction Agent...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {prediction.events.map((event) => {
        const Icon = icons[event.title] || Home;

        const active =
          selectedEvent?.id === event.id;

        return (
          <motion.button
            key={event.id}
            whileHover={{
              scale: 1.02,
            }}
            onClick={() =>
              selectEvent(event)
            }
            className={`w-full rounded-3xl border bg-white p-5 text-left transition-all

            ${
              active
                ? "border-blue-600 shadow-lg"
                : "border-slate-200 hover:border-blue-300"
            }`}
          >
            <div className="flex justify-between">

              <div className="flex gap-4">

                <div className="rounded-xl bg-blue-50 p-3">
                  <Icon
                    className="text-blue-600"
                    size={22}
                  />
                </div>

                <div>

                  <h3 className="font-semibold text-slate-800">
                    {event.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    Within {event.timeline_months} months
                  </p>

                </div>

              </div>

              <div className="text-right">

                <p className="text-2xl font-bold text-blue-600">
                  {event.confidence}%
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-medium

                  ${
                    event.priority === "High"
                      ? "bg-green-100 text-green-700"

                      : event.priority === "Medium"

                      ? "bg-orange-100 text-orange-700"

                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {event.priority}
                </span>

              </div>

            </div>
          </motion.button>
        );
      })}
    </div>
  );
}