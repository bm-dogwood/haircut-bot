// app/salons/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  MapPin,
  Clock,
  Star,
  Search,
  SlidersHorizontal,
  Navigation2,
} from "lucide-react";
import type { SalonResult } from "@/app/api/search/route";

function SalonsContent() {
  const searchParams = useSearchParams();
  const [zip, setZip] = useState(searchParams.get("zip") ?? "89149");
  const [inputZip, setInputZip] = useState(zip);
  const [sort, setSort] = useState<"wait" | "dist" | "rating">("wait");
  const [results, setResults] = useState<SalonResult[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSalons = async (z: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/search?zip=${z}&radius=20`);
      const data = await res.json();
      if (data.results) setResults(data.results);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalons(zip);
  }, [zip]);

  const sorted = [...results].sort((a, b) => {
    if (sort === "wait") return (a.waitMin ?? 999) - (b.waitMin ?? 999);
    if (sort === "dist") return a.distMiles - b.distMiles;
    if (sort === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
    return 0;
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const z = inputZip.replace(/\D/g, "").slice(0, 5);
    if (z.length === 5) setZip(z);
  };

  return (
    <div className="min-h-screen bg-[#080809] px-5 pb-24 pt-8 font-body">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/40">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c8a96e]" />
            {results.filter((r) => r.isPartner).length} partner stores · live
            wait times
          </div>
          <h1 className="font-heading italic text-5xl leading-none text-white md:text-6xl">
            Chairs near <span className="text-[#c8a96e]">{zip}</span>.
          </h1>
          <p className="mt-3 max-w-lg font-body text-sm font-light text-white/50">
            Partner stores are pre-wired with Bitly direct booking. Ranked by
            wait time, distance, or rating.
          </p>
        </div>

        {/* Search & Sort bar */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <form
            onSubmit={handleSearch}
            className="flex min-w-[260px] items-center overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-colors focus-within:border-[#c8a96e]/40"
          >
            <div className="flex flex-1 items-center gap-2 px-3 py-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#c8a96e]" />
              <input
                value={inputZip}
                onChange={(e) =>
                  setInputZip(e.target.value.replace(/\D/g, "").slice(0, 5))
                }
                placeholder="ZIP code"
                inputMode="numeric"
                className="w-full bg-transparent font-mono text-sm text-white outline-none placeholder:text-white/25"
              />
            </div>
            <button
              type="submit"
              className="flex items-center gap-1 border-l border-white/10 px-3 py-2.5 font-mono text-xs text-white/50 transition-colors hover:text-white"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
          </form>

          {/* Sort */}
          <div className="flex items-center overflow-hidden rounded-xl border border-white/10 bg-white/5 text-xs">
            {(["wait", "dist", "rating"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSort(s)}
                className={`px-4 py-2.5 font-mono transition ${
                  sort === s
                    ? "bg-[#c8a96e] text-black"
                    : "text-white/40 hover:text-white"
                }`}
              >
                {s === "wait" ? "Wait" : s === "dist" ? "Distance" : "Rating"}
              </button>
            ))}
          </div>
        </div>

        {/* Results grid */}
        {loading ? (
          <div className="grid gap-3 md:grid-cols-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl bg-white/5"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {sorted.map((salon) => (
              <SalonCard key={salon.id} salon={salon} />
            ))}
          </div>
        )}

        <p className="mt-8 font-mono text-[10px] text-white/20">
          Locations via OpenStreetMap Overpass API · No billing required ·
          Partner stores scraped from supercuts.com
        </p>
      </div>
    </div>
  );
}

export default function SalonsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-[#080809] font-mono text-sm text-white/20">
          Loading…
        </div>
      }
    >
      <SalonsContent />
    </Suspense>
  );
}

// ─── Salon Card ───────────────────────────────────────────────────────────────

function SalonCard({ salon }: { salon: SalonResult }) {
  const waitColor =
    salon.waitMin == null
      ? "#555"
      : salon.waitMin < 10
      ? "oklch(0.75 0.18 145)"
      : salon.waitMin < 20
      ? "#c8a96e"
      : "oklch(0.65 0.2 30)";

  return (
    <div className="group rounded-2xl border border-white/8 bg-[rgba(255,255,255,0.03)] p-5 transition-all hover:border-white/15 hover:bg-[rgba(255,255,255,0.05)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex items-center gap-2 flex-wrap">
            {salon.isPartner && (
              <span className="rounded bg-[#c8a96e]/20 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[#c8a96e]">
                Partner
              </span>
            )}
            <h3 className="truncate font-heading italic text-xl text-white">
              {salon.name}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-white/35">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {salon.distMiles} mi
            </span>
            {salon.rating && (
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-[#c8a96e] text-[#c8a96e]" />
                {salon.rating.toFixed(1)}
                {salon.reviews > 0 && (
                  <span className="text-white/20">({salon.reviews})</span>
                )}
              </span>
            )}
            <span>{salon.price}</span>
          </div>
        </div>

        {/* Wait bubble */}
        <div className="shrink-0 text-right">
          {salon.waitMin != null ? (
            <>
              <div
                className="font-heading italic leading-none text-4xl"
                style={{ color: waitColor }}
              >
                {salon.waitMin}
              </div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-white/30">
                min
              </div>
            </>
          ) : (
            <Clock className="h-5 w-5 text-white/20" />
          )}
        </div>
      </div>

      {/* Wait progress bar */}
      {salon.waitMin != null && (
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full"
            style={{
              width: `${Math.min((salon.waitMin / 45) * 100, 100)}%`,
              background: waitColor,
              opacity: 0.8,
            }}
          />
        </div>
      )}

      <div className="mt-4 flex items-center gap-2">
        <div className="flex flex-wrap gap-1.5">
          {salon.tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/8 bg-white/4 px-2 py-0.5 font-mono text-[10px] text-white/40"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          {salon.bookingUrl ? (
            <a
              href={salon.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-xl bg-[#c8a96e] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-black transition-opacity hover:opacity-90"
            >
              Book <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(
                salon.address
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2 font-mono text-[11px] text-white/40 transition-colors hover:border-white/25 hover:text-white"
            >
              Directions <Navigation2 className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
