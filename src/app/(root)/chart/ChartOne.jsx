"use client";
import React from "react";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";
import { GAMES } from "@/utils/gameConfig";

const ChartSattaTable = ({ charts = [], children }) => {
  // Dynamically calculate current and previous year
  const currentYear = new Date().getFullYear();
  const previousYear = currentYear - 1;

  const available = new Set(charts.map(({ slug }) => slug));
  const sattaLinks = GAMES.map((game) => ({
    id: game.order,
    href: `${game.key.replace("_", "-")}-yearly-chart-${currentYear}`,
    href2: `${game.key.replace("_", "-")}-yearly-chart-${previousYear}`,
    currentYear: `${currentYear}`,
    lastYear: `${previousYear}`,
    name: `${game.name}`
  })).filter((game) => available.has(game.href) || available.has(game.href2));

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-4 pb-8 mt-4">
      {/* Header Card */}
      <div className="bg-gradient-to-r from-violet-700 to-violet-600 rounded-xl p-6 mb-8 text-center">
        <p className="text-xl md:text-2xl font-bold text-white hindi-text">
          <Typewriter
            words={["ईमानदारी ही हमारी पहचान है।"]}
            cursor
            cursorBlinking={false}
            cursorStyle=""
            typeSpeed={80}
          />
        </p>
      </div>

      {/* Page Title */}
      <div className="text-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-violet-400">
          Satta King Record Charts {currentYear} &amp; {previousYear} – Monthly &amp; Yearly
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300 md:text-lg">
          Select any market below to open its full{" "}
          <strong>{currentYear} or {previousYear} monthly record chart</strong>.
          Our archive organizes historical daily numbers for{" "}
          <strong>
            Disawar, Shirdi Dham, Kaliyar, Delhi Bazar, Shri Ganesh, Faridabad,
            Shakti Peeth, Ghaziabad, Mathura, and Gali
          </strong>{" "}
          into clean month-by-month tables for quick reference.
        </p>
      </div>

      {children}

      <h2 className="mb-4 text-center text-2xl font-bold text-violet-400">
        Yearly Charts by Market
      </h2>
      {/* Table */}
      <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-700">
        <table className="w-full text-center">
          <thead>
            <tr className="bg-gradient-to-r from-violet-700 to-violet-600">
              <th className="px-4 py-4 text-white font-bold text-sm uppercase tracking-wider">
                🎮 Games
              </th>
              <th className="px-4 py-4 text-white font-bold text-sm uppercase tracking-wider">
                {currentYear}
              </th>
              <th className="px-4 py-4 text-white font-bold text-sm uppercase tracking-wider">
                {previousYear}
              </th>
            </tr>
          </thead>
          <tbody>
            {sattaLinks.map((link, index) => (
              <tr
                key={index}
                className="hover:bg-slate-700/50 transition-all duration-300 border-b border-slate-700"
              >
                <td className="px-4 py-4">
                  <span className="text-slate-300 font-semibold text-base">
                    {link.name}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {available.has(link.href) ? <Link href={`/${link.href}`}>
                    <span className="inline-block bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105">
                      View
                    </span>
                  </Link> : <span className="text-slate-400">No results</span>}
                </td>
                <td className="px-4 py-3">
                  {available.has(link.href2) ? <Link href={`/${link.href2}`}>
                    <span className="inline-block bg-violet-600 hover:bg-violet-700 text-white px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105">
                      View
                    </span>
                  </Link> : <span className="text-slate-400">No results</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!sattaLinks.length && (
          <p className="p-6 text-center text-slate-400">No chart results available yet.</p>
        )}
      </div>

      <section className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-5 md:p-8">
        <h2 className="text-xl font-bold text-violet-400 md:text-2xl">
          How to View Yearly &amp; Monthly Satta Charts
        </h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-slate-300">
          <li>
            <strong>Choose Your Market:</strong> Locate any of the 10 major
            markets listed in the table above.
          </li>
          <li>
            <strong>Select the Year:</strong> Click <strong>View</strong> under
            the <strong>{currentYear}</strong> or <strong>{previousYear}</strong>{" "}
            column to open the complete 12-month grid for that market.
          </li>
          <li>
            <strong>Check Daily Records:</strong> Compare past dates across all
            months on one mobile-friendly page.
          </li>
        </ul>
      </section>

      {/* Bottom Decorative Element */}
      <div className="mt-8 flex justify-center">
        <div className="h-1 w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full"></div>
      </div>
    </div>
  );
};

export default ChartSattaTable;
