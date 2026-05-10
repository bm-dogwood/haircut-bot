// app/dashboard/page.tsx
"use client";

import { Activity, Clock, MapPin, Star, TrendingUp, Users } from "lucide-react";

const REGIONS = ["NYC", "LA", "Chicago", "Austin", "Miami", "Seattle"];

export default function Dashboard() {
  return (
    <div className="px-6 pb-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-flex items-center gap-2 w-fit">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />{" "}
            Live · refreshes every 30s
          </div>
          <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            The chair report.
          </h1>
          <p className="mt-4 text-white/70 font-body font-light text-sm md:text-base max-w-xl">
            A view across the network — what's hot, what's empty, where to walk
            in right now.
          </p>
        </div>

        {/* KPI row */}
        <div className="grid md:grid-cols-4 gap-4 mb-10">
          <Kpi
            icon={<Users className="h-4 w-4" />}
            label="In a chair now"
            value="284"
            trend="+12%"
          />
          <Kpi
            icon={<Clock className="h-4 w-4" />}
            label="Median wait"
            value="12m"
            trend="-3m"
          />
          <Kpi
            icon={<TrendingUp className="h-4 w-4" />}
            label="Bookings today"
            value="1,847"
            trend="+8%"
          />
          <Kpi
            icon={<Star className="h-4 w-4" />}
            label="Avg rating"
            value="4.7"
            trend="stable"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Big chart */}
          <div className="lg:col-span-2 liquid-glass rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-flex w-fit">
                  Network throughput
                </div>
                <h3 className="mt-3 font-heading italic text-2xl text-white">
                  Cuts per hour, all stores
                </h3>
              </div>
              <div className="liquid-glass rounded-full p-1 text-xs flex">
                {["24h", "7d", "30d"].map((p, i) => (
                  <button
                    key={p}
                    className={`px-3 py-1.5 rounded-full font-body ${
                      i === 0 ? "bg-white text-black" : "text-white/60"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <Chart />
            <div className="mt-4 flex justify-between text-[10px] font-mono text-white/40 uppercase">
              {["6a", "9a", "12p", "3p", "6p", "9p"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>

          {/* Regions */}
          <div className="liquid-glass rounded-3xl p-6">
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-flex w-fit">
              Region heatmap
            </div>
            <h3 className="mt-3 font-heading italic text-2xl text-white">
              Where it's busy
            </h3>
            <div className="mt-6 space-y-3">
              {REGIONS.map((r, i) => {
                const pct = [78, 62, 54, 89, 71, 45][i];
                return (
                  <div key={r}>
                    <div className="flex justify-between text-xs font-body text-white/70 mb-1">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3 w-3" />
                        {r}
                      </span>
                      <span className="font-mono text-white">{pct}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          background: `linear-gradient(90deg, oklch(0.75 0.18 150), oklch(0.6 0.2 165))`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live feed */}
          <div className="lg:col-span-2 liquid-glass rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-flex w-fit">
                  Live feed
                </div>
                <h3 className="mt-3 font-heading italic text-2xl text-white">
                  Just happened
                </h3>
              </div>
              <Activity className="h-4 w-4 text-emerald-400 animate-pulse" />
            </div>
            <ul className="space-y-2">
              {[
                ["32s ago", "Booking", "Supercuts · Midtown", "mid fade · $24"],
                [
                  "1m ago",
                  "Walk-in",
                  "Fade Co. Brooklyn",
                  "beard line-up · $14",
                ],
                ["2m ago", "Booking", "Studio Sage", "color refresh · $48"],
                ["3m ago", "Booking", "Supercuts · Chelsea", "kids cut · $18"],
                ["5m ago", "Walk-in", "The Strand Barber", "hot towel · $32"],
                ["7m ago", "Booking", "Atelier 14", "highlights · $95"],
              ].map(([t, kind, store, svc], i) => (
                <li
                  key={i}
                  className="flex items-center gap-4 py-2 border-b border-white/5 last:border-0"
                >
                  <span className="text-[10px] font-mono text-white/40 w-12">
                    {t}
                  </span>
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      kind === "Booking"
                        ? "bg-[oklch(0.78_0.16_55_/_0.15)] text-[oklch(0.85_0.16_55)]"
                        : "bg-emerald-500/10 text-emerald-300"
                    }`}
                  >
                    {kind}
                  </span>
                  <span className="font-body text-sm text-white flex-1 truncate">
                    {store}
                  </span>
                  <span className="font-body text-xs text-white/50 truncate">
                    {svc}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Top services */}
          <div className="liquid-glass rounded-3xl p-6">
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-flex w-fit">
              Top of the day
            </div>
            <h3 className="mt-3 font-heading italic text-2xl text-white">
              Most-booked
            </h3>
            <div className="mt-6 space-y-4">
              {[
                ["Mid fade", 482, "$24"],
                ["Signature cut", 341, "$22"],
                ["Beard line-up", 218, "$14"],
                ["Long layers", 94, "$58"],
                ["Color refresh", 62, "$48"],
              ].map(([n, c, p], i) => (
                <div key={i} className="flex items-baseline gap-3">
                  <span className="font-heading italic text-2xl text-[oklch(0.78_0.16_55)] w-6">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between text-sm font-body">
                      <span className="text-white truncate">{n}</span>
                      <span className="text-white/50 font-mono text-xs">
                        {c} · {p}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Kpi({
  icon,
  label,
  value,
  trend,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="liquid-glass rounded-2xl p-5">
      <div className="flex items-center justify-between text-white/50 text-xs font-body">
        <span className="inline-flex items-center gap-2">
          {icon}
          {label}
        </span>
        <span className="text-emerald-400 font-mono">{trend}</span>
      </div>
      <div className="mt-3 font-heading italic text-4xl text-white">
        {value}
      </div>
    </div>
  );
}

function Chart() {
  const points = [
    20, 28, 35, 42, 55, 68, 78, 72, 80, 88, 82, 90, 85, 76, 84, 92, 88, 95, 82,
    70, 58, 44, 32, 24,
  ];
  const max = Math.max(...points);
  const w = 100 / (points.length - 1);
  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${i * w},${100 - (p / max) * 90}`)
    .join(" ");
  const area = `${path} L100,100 L0,100 Z`;
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="w-full h-48"
    >
      <defs>
        <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
          <stop
            offset="0%"
            stopColor="oklch(0.75 0.18 150)"
            stopOpacity="0.5"
          />
          <stop
            offset="100%"
            stopColor="oklch(0.75 0.18 150)"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#g)" />
      <path
        d={path}
        fill="none"
        stroke="oklch(0.85 0.16 55)"
        strokeWidth="0.6"
        vectorEffect="non-scaling-stroke"
      />
      {points.map((p, i) => (
        <circle
          key={i}
          cx={i * w}
          cy={100 - (p / max) * 90}
          r="0.6"
          fill="white"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
