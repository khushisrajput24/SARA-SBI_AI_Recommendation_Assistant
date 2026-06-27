"use client";

interface ConfidenceRingProps {
  value: number;
}

export default function ConfidenceRing({
  value,
}: ConfidenceRingProps) {

  const radius = 72;

  const stroke = 12;

  const normalizedRadius = radius - stroke / 2;

  const circumference =
    normalizedRadius * 2 * Math.PI;

  const offset =
    circumference -
    (value / 100) * circumference;

  return (

    <div className="relative flex items-center justify-center">

      <svg
        width={170}
        height={170}
        className="-rotate-90"
      >

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          stroke="#E2E8F0"
          strokeWidth={stroke}
          fill="transparent"
        />

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          stroke="#2563EB"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition:
              "stroke-dashoffset .8s ease",
          }}
        />

      </svg>

      <div className="absolute text-center">

        <h2 className="text-4xl font-bold text-slate-800">

          {value}

        </h2>

        <p className="text-blue-600">

          %

        </p>

      </div>

    </div>

  );

}