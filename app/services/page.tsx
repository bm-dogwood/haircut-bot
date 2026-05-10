// app/services/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";

import fadeImg from "@/public/style.jpeg";
import layersImg from "@/public/layers.jpeg";
import heroImg from "@/public/hero.jpeg";
import scissorsImg from "@/public/scissors.jpeg";

const CATEGORIES = [
  {
    name: "Cuts",
    img: heroImg,
    items: [
      ["Signature cut", "$22", "30 min", "Wash, cut, style. The classic."],
      [
        "Mid fade",
        "$24",
        "30 min",
        "Skin to scissors, blended in eight passes.",
      ],
      [
        "Long layers",
        "$58",
        "60 min",
        "Movement, weight removal, glossy finish.",
      ],
      ["Kids cut", "$18", "25 min", "12 and under. Sticker included."],
    ],
  },
  {
    name: "Color",
    img: layersImg,
    items: [
      ["Color refresh", "$48", "45 min", "Single-process root touch up."],
      ["Highlights", "$95", "90 min", "Hand-painted, no foils, sun-kissed."],
      ["Gloss & tone", "$38", "30 min", "Shine bomb. Walk out reflective."],
    ],
  },
  {
    name: "Beard & finish",
    img: fadeImg,
    items: [
      ["Beard line-up", "$14", "15 min", "Razor edges, no guesswork."],
      ["Hot towel shave", "$32", "30 min", "Steam, oil, single-blade."],
      ["Blow-dry & style", "$28", "25 min", "Smooth, voluminous, photo-ready."],
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="px-6 pb-32">
      <div className="max-w-7xl mx-auto">
        {/* hero */}
        <div className="relative liquid-glass rounded-[2rem] overflow-hidden mb-16">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={scissorsImg}
              alt="Barber scissors"
              fill
              className="object-cover opacity-30"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(15,12,10,0.95), rgba(15,12,10,0.5))",
            }}
          />
          <div className="relative p-8 md:p-14">
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-flex w-fit">
              Service menu
            </div>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] max-w-3xl">
              Every cut, every price.
              <br />
              Nothing hiding in the back.
            </h1>
            <p className="mt-4 text-white/70 font-body font-light text-sm md:text-base max-w-xl">
              Prices are the partner-store standard. Independent salons may vary
              by ±15% — we show theirs on the salon card.
            </p>
          </div>
        </div>

        {CATEGORIES.map((cat, idx) => (
          <div key={cat.name} className="mb-16">
            <div className="grid lg:grid-cols-12 gap-6">
              <div className={`lg:col-span-4 ${idx % 2 ? "lg:order-2" : ""}`}>
                <div className="relative rounded-3xl overflow-hidden aspect-square">
                  <Image
                    src={cat.img}
                    alt={cat.name}
                    fill
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(15,12,10,0.85), transparent 50%)",
                    }}
                  />
                  <div className="absolute bottom-0 left-0 p-6">
                    <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-flex w-fit">
                      {cat.items.length} options
                    </div>
                    <h2 className="mt-3 text-4xl md:text-5xl font-heading italic text-white tracking-tight leading-[0.9]">
                      {cat.name}
                    </h2>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8 space-y-3">
                {cat.items.map(([n, p, t, d]) => (
                  <div
                    key={n}
                    className="liquid-glass rounded-2xl p-6 flex items-center gap-6 group hover:bg-white/[0.04] transition"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-heading italic text-2xl text-white">
                          {n}
                        </h3>
                        <div className="font-mono text-white text-base shrink-0">
                          {p}
                        </div>
                      </div>
                      <p className="mt-1 text-white/60 font-body font-light text-sm">
                        {d}
                      </p>
                      <div className="mt-2 inline-flex items-center gap-1 text-xs text-white/40 font-mono">
                        <Clock className="h-3 w-3" />
                        {t}
                      </div>
                    </div>
                    <Link
                      href="/salons"
                      className="liquid-glass-strong rounded-full p-3 shrink-0 hover:bg-white/10 transition"
                    >
                      <ArrowUpRight className="h-4 w-4 text-white" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
