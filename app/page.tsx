"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import {
  MapPin,
  Search,
  Clock,
  ArrowUpRight,
  ChevronUp,
  ChevronDown,
  Navigation2,
  X,
  Star,
  Navigation,
  Shield,
  Award,
  Phone,
  Heart,
  Crosshair,
  Radio,
  Compass,
  Sparkles,
  Scissors,
  FlameIcon,
} from "lucide-react";
import type { SalonResult } from "@/app/api/search/route";
import Image from "next/image";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

// ─── Global styles ────────────────────────────────────────────────────────────
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400;1,700&family=Space+Grotesk:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');

  @keyframes marquee       { from{transform:translateX(0)} to{transform:translateX(-33.333%)} }
  @keyframes slide-up      { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slide-down    { from{opacity:0;transform:translateY(-14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fade-in       { from{opacity:0} to{opacity:1} }
  @keyframes fade-out      { from{opacity:1} to{opacity:0} }
  @keyframes scale-in      { from{opacity:0;transform:scale(.94)} to{opacity:1;transform:scale(1)} }
  @keyframes splash-exit   { from{transform:translateY(0);opacity:1} to{transform:translateY(-100%);opacity:0} }
  @keyframes counter-spin  { to{transform:rotate(360deg)} }
  @keyframes shimmer       { 0%{background-position:-1000px 0} 100%{background-position:1000px 0} }
  @keyframes glow-pulse    { 0%,100%{opacity:.5} 50%{opacity:1} }
  @keyframes float         { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  @keyframes scanline      {
    0%   { top: -8%; opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: .6; }
    100% { top: 108%; opacity: 0; }
  }

  .animate-marquee    { animation: marquee 28s linear infinite; }
  .animate-slide-up   { animation: slide-up .35s ease-out both; }
  .animate-slide-down { animation: slide-down .35s ease-out both; }
  .animate-fade-in    { animation: fade-in .4s ease-out both; }
  .animate-scale-in  { animation: scale-in .5s cubic-bezier(.16,1,.3,1) both; }
  .splash-exit        { animation: splash-exit .7s cubic-bezier(.76,0,.24,1) forwards; }
  .shimmer { background:linear-gradient(90deg,transparent,rgba(251,191,36,.1),transparent);background-size:1000px 100%;animation:shimmer 2s infinite; }

  .salon-list::-webkit-scrollbar { width:2px; }
  .salon-list::-webkit-scrollbar-track { background:transparent; }
  .salon-list::-webkit-scrollbar-thumb { background:rgba(251,191,36,.4);border-radius:1px; }
`;

// ─── Marquee ──────────────────────────────────────────────────────────────────
const TICKER = [
  "LIVE WAIT TIMES",
  "✦",
  "REAL-TIME AVAILABILITY",
  "✦",
  "PARTNER NETWORK ACTIVE",
  "✦",
  "53 PARTNER STORES",
  "✦",
  "INSTANT BOOKING",
  "✦",
  "20-MILE COVERAGE",
  "✦",
];

function MarqueeBanner() {
  return (
    <div className="relative z-40 overflow-hidden border-b border-amber-500/30 bg-gradient-to-r from-amber-950/20 via-black to-amber-950/20">
      <div className="flex animate-marquee whitespace-nowrap py-2">
        {[...TICKER, ...TICKER, ...TICKER].map((item, i) => (
          <span
            key={i}
            className={`mx-4 font-mono text-[10px] tracking-[.25em] uppercase ${
              item === "✦" ? "text-amber-400" : "text-amber-200/50"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute left-0 right-0 top-[33px] z-30 flex items-center justify-between px-6 py-4 md:px-8">
      <div className="flex items-center gap-3">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-amber-500/50 bg-amber-500/15 shadow-lg shadow-amber-500/20">
          <Compass className="h-4 w-4 text-amber-400" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-black animate-pulse" />
        </div>
        <div>
          <div
            className="text-lg italic text-white leading-none tracking-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}
          >
            SalonNav
          </div>
          <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[.2em] text-amber-400/60">
            Live Locator System
          </div>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Radio className="h-3 w-3 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-amber-300/50">
            Signal Active
          </span>
        </div>
        <div className="h-4 w-px bg-amber-500/30" />
        <div className="font-mono text-[10px] uppercase tracking-widest text-amber-300/40">
          {time}
        </div>
      </div>
    </div>
  );
}

// ─── Splash Screen with Background Image ────────────────────────────────────────────
function SplashScreen({ onEnter }: { onEnter: () => void }) {
  const [exiting, setExiting] = useState(false);
  const [zipInput, setZipInput] = useState("");
  const [ready, setReady] = useState(false);

  // Stagger the headline words in
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(id);
  }, []);

  const handleEnter = () => {
    setExiting(true);
    setTimeout(onEnter, 680);
  };

  return (
    <div
      className={`absolute inset-0 z-50 flex flex-col overflow-hidden ${
        exiting ? "splash-exit" : ""
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/salon.jpeg"
          alt="Salon background"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Animated scanline */}
      <div
        className="pointer-events-none absolute left-0 right-0 h-[2px] z-10"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(251,191,36,.25), transparent)",
          animation: "scanline 4s linear infinite",
        }}
      />

      {/* Grid overlay - subtle */}
      <div
        className="absolute inset-0 opacity-10 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(251,191,36,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(251,191,36,.15) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Top strip */}
      <div className="relative z-10">
        <MarqueeBanner />
      </div>

      {/* ── Main content — occupies roughly the top half ── */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-0 pt-8 md:pt-4">
        {/* Eyebrow */}
        <div
          className="mb-8 inline-flex items-center gap-3 rounded-full px-4 py-2 backdrop-blur-sm"
          style={{
            border: "1px solid rgba(251,191,36,.35)",
            background: "rgba(0,0,0,.3)",
            animation: ready ? "fade-in .5s ease-out .1s both" : "none",
            opacity: ready ? undefined : 0,
          }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[.22em] text-amber-400/90">
            53 Partner Stores · Live Now
          </span>
        </div>

        {/* Headline */}
        <h1
          className="mb-4 text-center leading-[.88] tracking-tight"
          style={{
            fontFamily: "'Playfair Display',serif",
            animation: ready
              ? "slide-down .6s cubic-bezier(.16,1,.3,1) .15s both"
              : "none",
            opacity: ready ? undefined : 0,
          }}
        >
          <span
            className="block text-white drop-shadow-lg"
            style={{ fontSize: "clamp(46px,8vw,96px)" }}
          >
            Find a Chair.
          </span>
          <span
            className="block italic text-amber-400 drop-shadow-md"
            style={{ fontSize: "clamp(46px,8vw,96px)" }}
          >
            Skip the Wait.
          </span>
        </h1>

        {/* Sub */}
        <p
          className="mb-10 max-w-md text-center text-base font-light leading-relaxed text-white/70 drop-shadow-md"
          style={{
            fontFamily: "'Space Grotesk',sans-serif",
            animation: ready ? "fade-in .5s ease-out .35s both" : "none",
            opacity: ready ? undefined : 0,
          }}
        >
          Drop a ZIP. We rank every Supercuts by live wait time and drop you
          straight into a one-tap booking link.
        </p>

        {/* ZIP + CTA */}
        <div
          className="flex w-full max-w-sm flex-col gap-3"
          style={{
            animation: ready
              ? "slide-up .5s cubic-bezier(.16,1,.3,1) .45s both"
              : "none",
            opacity: ready ? undefined : 0,
          }}
        >
          <div
            className="flex items-stretch overflow-hidden rounded-xl backdrop-blur-md"
            style={{
              border: "1px solid rgba(251,191,36,.4)",
              background: "rgba(0,0,0,.7)",
            }}
          >
            <div className="flex flex-1 items-center gap-3 px-4 py-3.5">
              <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
              <input
                value={zipInput}
                onChange={(e) =>
                  setZipInput(e.target.value.replace(/\D/g, "").slice(0, 5))
                }
                onKeyDown={(e) =>
                  e.key === "Enter" && zipInput.length === 5 && handleEnter()
                }
                placeholder="Enter ZIP code"
                inputMode="numeric"
                className="min-w-0 flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder:text-white/40"
              />
            </div>
            <button
              onClick={handleEnter}
              className="flex items-center gap-2 px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[.12em] text-black transition-opacity hover:opacity-90"
              style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

          {/* Skip to map */}
          <button
            onClick={handleEnter}
            className="group flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-mono text-[11px] uppercase tracking-[.14em] text-amber-400/80 transition-all hover:text-amber-400 backdrop-blur-sm"
            style={{
              border: "1px solid rgba(251,191,36,.25)",
              background: "rgba(0,0,0,.3)",
            }}
          >
            <Scissors className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
            Enter the Map
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Trust stats */}
        <div
          className="mt-10 grid grid-cols-3 gap-4 w-full max-w-sm"
          style={{
            animation: ready ? "fade-in .5s ease-out .6s both" : "none",
            opacity: ready ? undefined : 0,
          }}
        >
          {[
            { v: "53", l: "Partner stores" },
            { v: "<12m", l: "Median wait" },
            { v: "1 tap", l: "To book" },
          ].map(({ v, l }) => (
            <div
              key={l}
              className="rounded-lg p-3 text-center backdrop-blur-sm"
              style={{
                border: "1px solid rgba(251,191,36,.2)",
                background: "rgba(0,0,0,.4)",
              }}
            >
              <div
                className="font-mono text-lg font-bold text-amber-400"
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontStyle: "italic",
                }}
              >
                {v}
              </div>
              <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[.15em] text-amber-400/60">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade — hints that the map is underneath */}
      <div
        className="pointer-events-none relative z-10 h-24 shrink-0"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(0,0,0,.7))",
        }}
      >
        <div className="flex items-end justify-center h-full pb-5 gap-2">
          <div
            className="h-1 w-1 rounded-full bg-amber-400/60 animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <div
            className="h-1 w-1 rounded-full bg-amber-400/80 animate-bounce"
            style={{ animationDelay: "120ms" }}
          />
          <div
            className="h-1 w-1 rounded-full bg-amber-400/60 animate-bounce"
            style={{ animationDelay: "240ms" }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true);
  const [zip, setZip] = useState("");
  const [activeZip, setActiveZip] = useState("89149");
  const [results, setResults] = useState<SalonResult[]>([]);
  const [center, setCenter] = useState<[number, number]>([36.25, -115.26]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<SalonResult | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [sort, setSort] = useState<"wait" | "dist" | "rating">("wait");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const search = useCallback(async (z: string) => {
    if (!z || z.length < 5) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/search?zip=${z}&radius=20`);
      const data = await res.json();
      if (data.results) {
        setResults(data.results);
        if (data.lat && data.lng) setCenter([data.lat, data.lng]);
        setActiveZip(z);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  // Pre-load data while splash is showing
  useEffect(() => {
    search("89149");
  }, [search]);

  const toggleFavorite = (id: string) =>
    setFavorites((p) =>
      p.includes(id) ? p.filter((f) => f !== id) : [...p, id]
    );

  const sorted = [...results].sort((a, b) => {
    if (sort === "wait") return (a.waitMin ?? 999) - (b.waitMin ?? 999);
    if (sort === "dist") return a.distMiles - b.distMiles;
    if (sort === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
    return 0;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    search(zip.replace(/\D/g, "").slice(0, 5));
  };

  const getBestWait = () => {
    const w = results.filter((r) => r.waitMin != null).map((r) => r.waitMin!);
    return w.length ? Math.min(...w) : null;
  };

  return (
    <div
      className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-neutral-950 via-neutral-900 to-black"
      style={{ fontFamily: "'Space Grotesk',sans-serif" }}
    >
      <style>{GLOBAL_STYLES}</style>

      {/* Dot-grid depth overlay - only visible when splash is gone */}
      <div
        className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-700 ${
          showSplash ? "opacity-0" : "opacity-100"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(circle,rgba(251,191,36,.1) 1px,transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Map — always mounted so it loads while splash shows */}
      <div className="absolute inset-0 z-0">
        <MapView
          center={center}
          results={results}
          selected={selected}
          onSelect={setSelected}
        />
      </div>

      {/* ── Splash (conditionally rendered with background image) ── */}
      {showSplash && <SplashScreen onEnter={() => setShowSplash(false)} />}

      {/* ── Map UI (always in DOM, shown under splash) ── */}
      <div
        className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-500 ${
          showSplash ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="pointer-events-auto absolute inset-0">
          {/* Top chrome */}
          <div className="absolute left-0 right-0 top-0 z-30">
            <MarqueeBanner />
            <Header />
          </div>

          {/* Search column */}
          <div className="absolute right-4 top-[110px] z-30 flex flex-col gap-2 md:right-6 md:top-[108px] w-[calc(100%-2rem)] md:w-[440px]">
            <form onSubmit={handleSubmit}>
              <div
                className={`flex items-stretch overflow-hidden rounded-xl transition-all duration-200 ${
                  isSearchFocused
                    ? "ring-2 ring-amber-500/60 shadow-[0_0_32px_rgba(251,191,36,.25)]"
                    : "shadow-[0_8px_32px_rgba(0,0,0,.4)]"
                }`}
                style={{
                  background: "rgba(12,12,16,.98)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(251,191,36,.25)",
                }}
              >
                <div className="flex flex-1 items-center gap-3 px-4 py-3">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <input
                    ref={inputRef}
                    value={zip}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    onChange={(e) =>
                      setZip(e.target.value.replace(/\D/g, "").slice(0, 5))
                    }
                    placeholder={`Enter ZIP — currently ${activeZip}`}
                    inputMode="numeric"
                    className="min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/25"
                    style={{ fontFamily: "'Space Mono',monospace" }}
                  />
                  {zip && (
                    <button
                      type="button"
                      onClick={() => setZip("")}
                      className="text-white/20 hover:text-white/60 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative flex items-center gap-2 px-5 py-3 overflow-hidden transition-all"
                  style={{
                    background: "linear-gradient(135deg,#fbbf24,#f59e0b)",
                    fontFamily: "'Space Mono',monospace",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {loading ? (
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                  ) : (
                    <Search className="h-3.5 w-3.5 text-black" />
                  )}
                  <span className="hidden sm:block text-[11px] font-bold uppercase tracking-[.12em] text-black">
                    Locate
                  </span>
                </button>
              </div>
            </form>

            {/* Stats strip */}
            {results.length > 0 && !loading && (
              <div
                className="flex items-center gap-0 rounded-xl overflow-hidden animate-fade-in backdrop-blur-md"
                style={{
                  border: "1px solid rgba(251,191,36,.2)",
                  background: "rgba(12,12,16,.95)",
                }}
              >
                <StatCell
                  icon={<Navigation className="h-3 w-3 text-amber-400" />}
                  label="Locations"
                  value={`${results.length}`}
                />
                <div className="w-px self-stretch bg-amber-500/30" />
                <StatCell
                  icon={<Award className="h-3 w-3 text-amber-400" />}
                  label="Partners"
                  value={`${results.filter((r) => r.isPartner).length}`}
                  accent
                />
                {getBestWait() != null && (
                  <>
                    <div className="w-px self-stretch bg-amber-500/30" />
                    <StatCell
                      icon={<FlameIcon className="h-3 w-3 text-orange-400" />}
                      label="Fastest"
                      value={`${getBestWait()}m`}
                      green
                    />
                  </>
                )}
              </div>
            )}
          </div>

          {/* Location button */}
          <button
            onClick={() => {
              navigator.geolocation?.getCurrentPosition((pos) => {
                setCenter([pos.coords.latitude, pos.coords.longitude]);
                fetch(
                  `https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`
                )
                  .then((r) => r.json())
                  .then((d) => {
                    const z = d.address?.postcode
                      ?.replace(/\D/g, "")
                      .slice(0, 5);
                    if (z) {
                      setZip(z);
                      search(z);
                    }
                  });
              });
            }}
            className="group absolute right-4 top-[210px] z-30 flex h-10 w-10 items-center justify-center rounded-lg transition-all hover:scale-105 md:right-6 md:top-[210px]"
            style={{
              background: "rgba(12,12,16,.95)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(251,191,36,.3)",
            }}
          >
            <Crosshair className="h-4 w-4 text-amber-400 group-hover:text-amber-300 transition-colors" />
          </button>

          {/* Drawer */}
          <div
            className={`absolute bottom-0 left-0 right-0 z-20 flex flex-col transition-all duration-500 ease-out md:bottom-5 md:left-5 md:right-auto md:w-[420px] md:rounded-2xl ${
              drawerOpen ? "h-[58vh] md:h-[calc(100vh-130px)]" : "h-[68px]"
            } rounded-t-2xl`}
            style={{
              background: "rgba(10,10,14,.98)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(251,191,36,.2)",
              boxShadow:
                "0 -8px 48px rgba(0,0,0,.6),0 0 0 1px rgba(251,191,36,.1)",
              maxHeight: "calc(100vh - 80px)",
            }}
          >
            <div className="absolute top-3 left-1/2 -translate-x-1/2 h-0.5 w-8 rounded-full bg-amber-500/30 md:hidden" />

            <button
              onClick={() => setDrawerOpen((v) => !v)}
              className="group flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    border: "1px solid rgba(251,191,36,.4)",
                    background:
                      "linear-gradient(135deg,rgba(251,191,36,.15),rgba(251,191,36,.05))",
                  }}
                >
                  <Navigation className="h-4 w-4 text-amber-400" />
                </div>
                <div>
                  <div
                    className="text-[15px] text-white leading-none italic"
                    style={{ fontFamily: "'Playfair Display',serif" }}
                  >
                    {loading
                      ? "Scanning area…"
                      : `${sorted.length} salons near ${activeZip}`}
                  </div>
                  {selected && (
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[.18em] text-amber-400">
                      1 selected ↗
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {loading && (
                  <span className="relative flex h-2 w-2 mr-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                  </span>
                )}
                <div
                  className="rounded-md p-1.5 group-hover:bg-amber-500/10 transition-colors"
                  style={{ border: "1px solid rgba(251,191,36,.2)" }}
                >
                  {drawerOpen ? (
                    <ChevronDown className="h-3.5 w-3.5 text-amber-400/60" />
                  ) : (
                    <ChevronUp className="h-3.5 w-3.5 text-amber-400/60" />
                  )}
                </div>
              </div>
            </button>

            {drawerOpen && (
              <>
                <div
                  className="flex items-center gap-1 border-y px-5 py-2.5"
                  style={{ borderColor: "rgba(251,191,36,.15)" }}
                >
                  <span className="mr-2 font-mono text-[9px] uppercase tracking-[.18em] text-amber-400/40">
                    Sort
                  </span>
                  {(
                    [
                      {
                        key: "wait",
                        label: "Wait",
                        icon: Clock,
                        color: "text-orange-400",
                      },
                      {
                        key: "dist",
                        label: "Nearest",
                        icon: Navigation2,
                        color: "text-emerald-400",
                      },
                      {
                        key: "rating",
                        label: "Top Rated",
                        icon: Star,
                        color: "text-amber-400",
                      },
                    ] as const
                  ).map(({ key, label, icon: Icon, color }) => (
                    <button
                      key={key}
                      onClick={() => setSort(key as typeof sort)}
                      className="flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-all duration-150"
                      style={{
                        fontFamily: "'Space Mono',monospace",
                        fontSize: "10px",
                        letterSpacing: ".08em",
                        textTransform: "uppercase",
                        background:
                          sort === key ? "rgba(251,191,36,.15)" : "transparent",
                        color:
                          sort === key ? "#fbbf24" : "rgba(255,255,255,.4)",
                        border:
                          sort === key
                            ? "1px solid rgba(251,191,36,.4)"
                            : "1px solid transparent",
                      }}
                    >
                      <Icon
                        className={`h-3 w-3 ${
                          sort === key ? color : "text-white/30"
                        }`}
                      />
                      {label}
                    </button>
                  ))}
                </div>
                <div className="salon-list flex-1 overflow-y-auto overscroll-contain">
                  {loading ? (
                    <div className="flex flex-col gap-2 p-5">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="h-24 animate-pulse rounded-lg shimmer"
                          style={{ background: "rgba(251,191,36,.05)" }}
                        />
                      ))}
                    </div>
                  ) : sorted.length === 0 ? (
                    <div className="flex h-40 flex-col items-center justify-center gap-2">
                      <Search className="h-7 w-7 text-amber-500/20" />
                      <p className="font-mono text-xs text-amber-300/30">
                        No results for ZIP {activeZip}
                      </p>
                    </div>
                  ) : (
                    <ul>
                      {sorted.map((salon, idx) => (
                        <SalonRow
                          key={salon.id}
                          salon={salon}
                          isActive={selected?.id === salon.id}
                          onClick={() => {
                            setSelected(
                              salon.id === selected?.id ? null : salon
                            );
                            setCenter([salon.lat, salon.lng]);
                          }}
                          onFavorite={() => toggleFavorite(salon.id)}
                          isFavorite={favorites.includes(salon.id)}
                          index={idx}
                        />
                      ))}
                    </ul>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Store card */}
          {selected && (
            <div className="absolute bottom-[calc(58vh+16px)] left-4 right-4 z-30 animate-slide-up md:bottom-auto md:left-auto md:right-6 md:top-[260px] md:w-[420px]">
              <StoreCard salon={selected} onClose={() => setSelected(null)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components (unchanged from document) ─────────────────────────────────

function StatCell({
  icon,
  label,
  value,
  accent,
  green,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: boolean;
  green?: boolean;
}) {
  return (
    <div className="flex flex-1 items-center gap-2.5 px-4 py-2.5">
      <div
        className={
          accent
            ? "text-amber-400"
            : green
            ? "text-orange-400"
            : "text-amber-400/40"
        }
      >
        {icon}
      </div>
      <div>
        <div
          className={`text-[13px] font-semibold leading-none ${
            accent ? "text-amber-400" : green ? "text-orange-400" : "text-white"
          }`}
          style={{ fontFamily: "'Space Mono',monospace" }}
        >
          {value}
        </div>
        <div className="mt-0.5 text-[9px] uppercase tracking-[.15em] text-amber-400/40">
          {label}
        </div>
      </div>
    </div>
  );
}

function SalonRow({
  salon,
  isActive,
  onClick,
  onFavorite,
  isFavorite,
  index,
}: {
  salon: SalonResult;
  isActive: boolean;
  onClick: () => void;
  onFavorite: () => void;
  isFavorite: boolean;
  index: number;
}) {
  const wc =
    salon.waitMin == null
      ? "text-white/30"
      : salon.waitMin < 10
      ? "text-emerald-400"
      : salon.waitMin < 20
      ? "text-amber-400"
      : "text-orange-500";
  return (
    <li
      className="group relative"
      style={{
        borderBottom: "1px solid rgba(251,191,36,.08)",
        background: isActive
          ? "linear-gradient(90deg,rgba(251,191,36,.12),transparent)"
          : "transparent",
        transition: "all .2s",
      }}
    >
      {isActive && (
        <div
          className="absolute left-0 top-0 bottom-0 w-0.5 rounded-r"
          style={{
            background: "linear-gradient(180deg,#fbbf24,#f59e0b,transparent)",
          }}
        />
      )}
      <button
        onClick={onClick}
        className="w-full px-5 py-4 text-left hover:bg-amber-500/5 transition-colors"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[9px] text-amber-400/30">
                {String(index + 1).padStart(2, "0")}
              </span>
              {salon.isPartner && (
                <span
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[8px] uppercase tracking-[.15em] text-amber-400"
                  style={{
                    background: "rgba(251,191,36,.15)",
                    border: "1px solid rgba(251,191,36,.3)",
                  }}
                >
                  <Sparkles className="h-2.5 w-2.5" /> Partner
                </span>
              )}
            </div>
            <h3
              className="text-[15px] text-white leading-snug italic"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              {salon.name}
            </h3>
            <div
              className="mt-1.5 flex items-center gap-3"
              style={{ fontFamily: "'Space Mono',monospace" }}
            >
              <span className="flex items-center gap-1 text-[10px] text-emerald-400/60">
                <Navigation2 className="h-2.5 w-2.5" />
                {salon.distMiles} mi
              </span>
              {salon.rating && (
                <span className="flex items-center gap-1 text-[10px] text-amber-400/60">
                  <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                  {salon.rating.toFixed(1)}
                  {salon.reviews > 0 && (
                    <span className="text-amber-400/30">
                      {" "}
                      ({salon.reviews})
                    </span>
                  )}
                </span>
              )}
              <span className="text-[10px] text-amber-400/40">
                {salon.price}
              </span>
            </div>
          </div>
          <div className="shrink-0 text-right">
            {salon.waitMin != null ? (
              <>
                <div
                  className={`font-mono text-2xl font-bold leading-none ${wc}`}
                >
                  {salon.waitMin}
                </div>
                <div className="mt-1 font-mono text-[8px] uppercase tracking-[.15em] text-amber-400/40">
                  min
                </div>
                <div className="mt-2 h-0.5 w-12 overflow-hidden rounded-full bg-amber-500/20">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.min((salon.waitMin / 45) * 100, 100)}%`,
                      background:
                        salon.waitMin < 10
                          ? "#10b981"
                          : salon.waitMin < 20
                          ? "#fbbf24"
                          : "#f97316",
                    }}
                  />
                </div>
              </>
            ) : (
              <Clock className="h-4 w-4 text-amber-500/30" />
            )}
          </div>
        </div>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onFavorite();
        }}
        className="absolute right-5 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Heart
          className={`h-3.5 w-3.5 transition-all ${
            isFavorite
              ? "fill-rose-500 text-rose-500"
              : "text-white/20 hover:text-rose-400"
          }`}
        />
      </button>
    </li>
  );
}

function StoreCard({
  salon,
  onClose,
}: {
  salon: SalonResult;
  onClose: () => void;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl animate-slide-up"
      style={{
        background: "rgba(10,10,14,.99)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(251,191,36,.3)",
        boxShadow:
          "0 32px 80px rgba(0,0,0,.6),0 0 0 1px rgba(251,191,36,.2),0 0 24px rgba(251,191,36,.1)",
      }}
    >
      <div
        className="h-px w-full"
        style={{
          background: "linear-gradient(90deg,#fbbf24,#f59e0b 60%,transparent)",
        }}
      />
      <div className="absolute top-0 left-10 w-20 h-px bg-amber-400 blur-sm" />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            {salon.isPartner && (
              <div
                className="mb-2 inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[9px] uppercase tracking-[.2em] text-amber-400"
                style={{
                  background: "rgba(251,191,36,.15)",
                  border: "1px solid rgba(251,191,36,.3)",
                  fontFamily: "'Space Mono',monospace",
                }}
              >
                <Shield className="h-2.5 w-2.5" /> Verified Partner
              </div>
            )}
            <h2
              className="text-2xl text-white leading-tight italic"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              {salon.name}
            </h2>
            <p className="mt-1.5 font-mono text-[10px] text-amber-300/50 leading-relaxed">
              {salon.address}
            </p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 rounded-lg p-2 text-white/30 hover:text-amber-400 hover:bg-amber-500/10 transition-all"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            {
              label: "Wait",
              value: salon.waitMin != null ? `${salon.waitMin}m` : "—",
              accent: salon.waitMin != null && salon.waitMin < 10,
            },
            { label: "Distance", value: `${salon.distMiles} mi` },
            { label: "Price", value: salon.price || "—" },
          ].map(({ label, value, accent }) => (
            <div
              key={label}
              className="rounded-lg p-3 text-center hover:scale-105 transition-all"
              style={{
                background: "rgba(251,191,36,.08)",
                border: "1px solid rgba(251,191,36,.15)",
              }}
            >
              <div
                className={`font-mono text-lg font-bold leading-none ${
                  accent ? "text-amber-400" : "text-white"
                }`}
              >
                {value}
              </div>
              <div className="mt-1.5 font-mono text-[8px] uppercase tracking-[.18em] text-amber-400/40">
                {label}
              </div>
            </div>
          ))}
        </div>
        {salon.rating && (
          <div
            className="mt-3 flex items-center gap-3 rounded-lg px-3 py-2.5"
            style={{
              background: "rgba(251,191,36,.06)",
              border: "1px solid rgba(251,191,36,.12)",
            }}
          >
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i <= Math.round(salon.rating!)
                      ? "fill-amber-400 text-amber-400"
                      : "text-white/10"
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-sm font-bold text-white">
              {salon.rating.toFixed(1)}
            </span>
            {salon.reviews > 0 && (
              <span className="font-mono text-[10px] text-amber-400/40">
                {salon.reviews.toLocaleString()} reviews
              </span>
            )}
          </div>
        )}
        <div className="mt-4 flex gap-2">
          {salon.bookingUrl ? (
            <a
              href={salon.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 items-center justify-center gap-2 rounded-xl py-3 transition-all hover:scale-[1.02] active:scale-[.98] overflow-hidden relative"
              style={{
                background: "linear-gradient(135deg,#fbbf24,#f59e0b)",
                fontFamily: "'Space Mono',monospace",
                fontSize: "11px",
                fontWeight: "700",
                letterSpacing: ".12em",
                textTransform: "uppercase",
                color: "#000",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              Book Now{" "}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : (
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(
                salon.address
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-white/50 hover:text-amber-400 transition-all"
              style={{
                border: "1px solid rgba(251,191,36,.2)",
                fontFamily: "'Space Mono',monospace",
                fontSize: "11px",
                letterSpacing: ".1em",
                textTransform: "uppercase",
              }}
            >
              Get Directions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(
              salon.address
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-xl px-4 py-3 text-white/30 hover:text-amber-400 transition-all"
            style={{ border: "1px solid rgba(251,191,36,.2)" }}
          >
            <Navigation2 className="h-3.5 w-3.5" />
          </a>
        </div>
        <div
          className="mt-4 flex items-center justify-between pt-3"
          style={{ borderTop: "1px solid rgba(251,191,36,.1)" }}
        >
          <span className="font-mono text-[9px] uppercase tracking-[.18em] text-amber-400/30">
            Open until 8:00 PM
          </span>
          <button className="flex items-center gap-1.5 font-mono text-[10px] text-amber-400/40 hover:text-amber-400 transition-colors">
            <Phone className="h-3 w-3" />
            Call
          </button>
        </div>
      </div>
    </div>
  );
}

function Flame({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2c0 0-5 5-5 10a5 5 0 0010 0c0-5-5-10-5-10zm0 14a3 3 0 01-3-3c0-2 1.5-4 3-5.5C13.5 9 15 11 15 13a3 3 0 01-3 3z" />
    </svg>
  );
}

function MapSkeleton() {
  return (
    <div
      className="h-full w-full flex flex-col items-center justify-center gap-3"
      style={{ background: "linear-gradient(135deg,#0a0a0e,#050508)" }}
    >
      <div
        className="rounded-full p-4 animate-pulse"
        style={{
          border: "1px solid rgba(251,191,36,.3)",
          background: "rgba(251,191,36,.1)",
        }}
      >
        <MapPin className="h-5 w-5 text-amber-400/60" />
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[.2em] text-amber-400/30">
        Loading map…
      </span>
    </div>
  );
}
