// components/Header.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScissorsLogo } from "./ScissorsLogo";

const links = [
  { href: "/", label: "Home" },
  { href: "/salons", label: "Salons" },
  { href: "/services", label: "Services" },
  { href: "/dashboard", label: "Live" },
  { href: "/about", label: "About" },
] as const;

export function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <ScissorsLogo className="h-5 w-5 text-white" />
          <span className="font-heading italic text-white text-lg leading-none">
            haircut<span className="text-[oklch(0.75_0.18_150)]">.bot</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3.5 py-1.5 text-xs font-body font-medium rounded-md transition-colors ${
                isActive(l.href)
                  ? "text-white bg-white/5"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/salons"
          className="bg-white text-black rounded-md px-4 py-1.5 text-xs font-body font-medium hover:bg-white/90 transition-colors"
        >
          Find a chair
        </Link>
      </div>
    </header>
  );
}
