"use client";

import {
  Calendar,
  Brain,
  Sparkles,
} from "lucide-react";

import { usePredictionStore } from "@/store/predictionStore";

import ConfidenceRing from "./ConfidenceRing";

export default function EventDetail() {

  const selectedEvent =
    usePredictionStore(
      (state) => state.selectedEvent
    );

  if (!selectedEvent) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <p className="text-center text-slate-500">
          Select an event to view details.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Prediction */}

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

        <div className="flex justify-between">

          <div>

            <h2 className="text-3xl font-bold text-slate-800">

              {selectedEvent.title}

            </h2>

            <p className="mt-2 text-slate-500">

              AI Generated Prediction

            </p>

          </div>

          <ConfidenceRing
            value={selectedEvent.confidence}
          />

        </div>

      </div>

      {/* Timeline */}

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-4 flex items-center gap-2">

          <Calendar
            className="text-blue-600"
          />

          <h3 className="text-lg font-semibold">

            Expected Timeline

          </h3>

        </div>

        <p className="text-slate-700">

          {selectedEvent.timeline_months} Months

        </p>

      </div>

      {/* Behaviour */}

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center gap-2">

          <Brain
            className="text-blue-600"
          />

          <h3 className="text-lg font-semibold">

            Behaviour Signals

          </h3>

        </div>

        <div className="space-y-5">

          {Object.entries(
            selectedEvent.behaviour_signals
          ).map(([key, value]) => (

            <div key={key}>

              <div className="mb-2 flex justify-between">

                <span className="capitalize text-slate-600">

                  {key.replaceAll("_", " ")}

                </span>

                <span className="font-semibold">

                  {value}%

                </span>

              </div>

              <div className="h-2 rounded-full bg-slate-200">

                <div
                  className="h-2 rounded-full bg-blue-600 transition-all"
                  style={{
                    width: `${value}%`,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* AI Explanation */}

      <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6">

        <div className="mb-4 flex items-center gap-2">

          <Sparkles
            className="text-blue-600"
          />

          <h3 className="font-semibold">

            AI Insight

          </h3>

        </div>

        <p className="leading-7 text-slate-700">

          {selectedEvent.explanation}

        </p>

      </div>

    </div>
  );

}