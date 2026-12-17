"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const links = [
  { title: "Home", href: "/" },
  { title: "Charts", href: "/chart" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-40 border-b border-violet-400/20 bg-slate-950/95 shadow-lg shadow-black/15 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-3 py-2 sm:px-6">
        <Link href="/" aria-label="Satta King Result 1 home"
          className="flex min-h-11 shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950">
          <Image src="/logo.png" alt="" width={44} height={44} className="h-10 w-10 sm:h-11 sm:w-11" />
          <span className="hidden text-base font-bold tracking-tight text-white sm:block">
            Satta King <span className="text-amber-400">Result 1</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-1">
          {links.map((link) => {
            const active = link.href === "/"
              ? pathname === "/"
              : pathname === "/chart" || pathname.includes("-yearly-chart-");
            return (
              <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 min-w-20 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transition-none sm:min-w-24 sm:px-6 sm:text-base ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow-sm shadow-amber-500/20"
                    : "text-slate-200 hover:bg-white/10 hover:text-white active:bg-white/15"
                }`}>
                {link.title}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
