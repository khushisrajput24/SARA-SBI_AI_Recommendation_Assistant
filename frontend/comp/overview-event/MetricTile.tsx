"use client";

import { motion } from "framer-motion";
import type { ComponentType, SVGProps } from "react";

interface MetricTileProps {
  title: string;
  value: string;
  subtitle: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  color?: "blue" | "green" | "orange" | "purple";
}

const colors = {
  blue: {
    bg: "bg-blue-50",
    icon: "text-blue-600",
    ring: "border-blue-100",
  },
  green: {
    bg: "bg-green-50",
    icon: "text-green-600",
    ring: "border-green-100",
  },
  orange: {
    bg: "bg-orange-50",
    icon: "text-orange-600",
    ring: "border-orange-100",
  },
  purple: {
    bg: "bg-violet-50",
    icon: "text-violet-600",
    ring: "border-violet-100",
  },
};

export default function MetricTile({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "blue",
}: MetricTileProps) {
  const theme = colors[color];

  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`
        rounded-3xl
        border
        ${theme.ring}
        bg-white
        p-6
        shadow-sm
        hover:shadow-xl
        transition-all
      `}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <h2 className="mt-2 text-4xl font-bold text-slate-800">
            {value}
          </h2>

          <p className="mt-3 text-sm text-slate-500">
            {subtitle}
          </p>
        </div>

        <div
          className={`
            h-14
            w-14
            rounded-2xl
            ${theme.bg}
            flex
            items-center
            justify-center
          `}
        >
          <Icon className={`h-7 w-7 ${theme.icon}`} />
        </div>
      </div>
    </motion.div>
  );
}