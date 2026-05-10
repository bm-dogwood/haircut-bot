const items = [
  "53 stores live",
  "avg wait 12 min",
  "from $18",
  "powered by Yelp Fusion",
  "Google Places",
  "Bitly direct booking",
  "Supercuts ready",
  "no hold music",
  "open 9am — 9pm",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/10 py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-12 pr-12">
            <span className="font-heading italic text-2xl md:text-3xl text-white/80">
              {t}
            </span>
            <span className="text-[oklch(0.78_0.16_55)] text-2xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
