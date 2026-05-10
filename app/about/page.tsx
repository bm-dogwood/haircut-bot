import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import salonImg from "@/public/salon.jpeg";

export const metadata = {
  title: "About — HAIRCUT.BOT",
  description:
    "We built a bot because phone trees are an insult to your time. Here's the stack and the story.",
};

export default function About() {
  return (
    <div className="px-6 pb-32">
      <div className="max-w-5xl mx-auto">
        <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-flex w-fit">
          About
        </div>
        <h1 className="mt-5 text-5xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight leading-[0.9] max-w-3xl">
          We built a bot because
          <br />
          phone trees are an
          <br />
          <span className="text-[oklch(0.78_0.16_55)]">
            insult to your time.
          </span>
        </h1>

        <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-5 text-white/70 font-body font-light text-base leading-relaxed">
            <p>
              HAIRCUT.BOT started as a Friday afternoon side quest: how fast can
              we get from "I need a cut" to "barber knows my name"?
            </p>
            <p>
              Two weekends and 53 Bitly links later, we had it down to three
              taps. We added live wait times, then reviews, then a side-by-side
              compare — and suddenly it was a real product.
            </p>
            <p>
              No app. No account. No upsell to a $9/month membership. Just the
              salon and the chair, the way it always should have been.
            </p>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
            <Image
              src={salonImg}
              alt="Salon interior"
              fill
              className="object-cover"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(15,12,10,0.6), transparent)",
              }}
            />
          </div>
        </div>

        <div className="mt-24">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-flex w-fit">
            The stack
          </div>
          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            Mostly free APIs, generously stitched.
          </h2>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              ["Google Places", "Free tier", "Salon discovery + geocoding"],
              ["Yelp Fusion", "FREE · 5K/day", "Reviews + ratings aggregation"],
              ["Bitly", "Done", "53 direct booking shortlinks"],
              ["Supercuts", "Scraped", "Live wait times + chair counts"],
              ["Zenoti", "TBD", "Inventory & barber availability"],
              ["Launch Library", "FREE", "Just because we love space"],
            ].map(([n, t, d]) => (
              <div key={n} className="liquid-glass rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div className="font-heading italic text-2xl text-white">
                    {n}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-md bg-white/5 border border-white/10 text-white/60">
                    {t}
                  </span>
                </div>
                <p className="mt-2 text-white/60 font-body font-light text-sm">
                  {d}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 liquid-glass-strong rounded-[2rem] p-12 md:p-16 text-center">
          <h2 className="text-4xl md:text-5xl font-heading italic text-white tracking-tight leading-[0.9]">
            Ready when you are.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/salons"
              className="liquid-glass-strong rounded-full px-6 py-3 text-sm text-white font-body font-medium inline-flex items-center gap-2"
            >
              Find a chair <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="bg-white text-black rounded-full px-6 py-3 text-sm font-body font-medium"
            >
              See live data
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
