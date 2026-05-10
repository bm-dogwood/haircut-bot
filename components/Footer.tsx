import Link from "next/link";
import { ScissorsLogo } from "./ScissorsLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 mt-32">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <ScissorsLogo className="h-5 w-5 text-white" />
            <span className="font-heading italic text-white text-xl">
              haircut<span className="text-[oklch(0.78_0.16_55)]">.bot</span>
            </span>
          </Link>
          <p className="mt-4 text-white/50 font-body font-light text-sm">
            The fastest way from a bad hair day to a fresh fade. 53 stores. Zero
            hold music.
          </p>
        </div>
        {[
          {
            title: "Product",
            items: ["Salons", "Services", "Live wait times", "Compare"],
          },
          {
            title: "Data sources",
            items: ["Google Places", "Yelp Fusion", "Bitly", "Zenoti"],
          },
          { title: "Company", items: ["About", "Press", "Careers", "Contact"] },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-white/40 text-xs uppercase tracking-widest mb-4 font-body">
              {col.title}
            </div>
            <ul className="space-y-2.5">
              {col.items.map((i) => (
                <li
                  key={i}
                  className="text-white/70 hover:text-white text-sm font-body font-light cursor-pointer transition-colors"
                >
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 px-6 py-6 text-center text-xs text-white/30 font-mono">
        © 2026 HAIRCUT.BOT — cuts, not cookies.
      </div>
    </footer>
  );
}
