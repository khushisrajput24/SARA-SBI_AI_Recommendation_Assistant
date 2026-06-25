"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
// Replaced external 'lucide-react' dependency with lightweight inline SVG icons
// to avoid module/type errors when the package is unavailable.
const LayoutDashboard = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="3" width="7" height="9" />
    <rect x="14" y="3" width="7" height="5" />
    <rect x="14" y="12" width="7" height="9" />
  </svg>
);

const Sparkles = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
    <path d="M5 20l1 2 2-1-1-2-2 1zM17 11l1 2 2-1-1-2-2 1z" />
  </svg>
);

const Bot = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="7" width="18" height="11" rx="2" />
    <path d="M8 7V5a4 4 0 0 1 8 0v2" />
    <path d="M8 12h.01M16 12h.01" />
  </svg>
);

const SlidersHorizontal = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="21" y1="4" x2="14" y2="4" />
    <line x1="10" y1="4" x2="3" y2="4" />
    <line x1="21" y1="12" x2="12" y2="12" />
    <line x1="8" y1="12" x2="3" y2="12" />
    <line x1="21" y1="20" x2="16" y2="20" />
    <line x1="12" y1="20" x2="3" y2="20" />
  </svg>
);

const GitBranch = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6 3v12" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 6v6" />
    <circle cx="18" cy="6" r="3" />
    <path d="M18 18a3 3 0 0 1-3-3V9" />
  </svg>
);

const items = [
  {
    label: "Overview",
    href: "/overview-event",
    icon: LayoutDashboard,
  },
  {
    label: "Recommendations",
    href: "/recommendations",
    icon: Sparkles,
  },
  {
    label: "AI Advisor",
    href: "/advisor",
    icon: Bot,
  },
  {
    label: "Future Engine",
    href: "/slider-goal",
    icon: SlidersHorizontal,
  },
  {
    label: "Alternate Futures",
    href: "/simulator",
    icon: GitBranch,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-[#081227] border-r border-slate-800 h-screen sticky top-0">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white">
          SBI Smart Advisor
        </h1>

        <p className="text-xs text-slate-400 mt-1">
          AI-Powered Financial Guidance
        </p>
      </div>

      <nav className="p-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition
                ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}