"use client";
import { useEffect, useState } from "react";
import { GAMES } from "@/utils/gameConfig";
import {
  getDisawarData,
  getTodayResult,
  getYesterdayResults,
} from "@/services/result";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";
import ExtraGamesTable from "./ExtraGamesTable";
import GameSection from "./GameSection";
import SattaResultTable from "./SattaResultTable";
import SimpleFAQ from "./SimpleFAQ";
import { isPublishedResult } from "@/utils/publishedResult";
import { getHomepageDateValues } from "@/utils/homepageSettings";

const SattaDashboard = ({
  todayResults = [],
  yesterdayResults = [],
  setting,
  monthlyResults = [],
  disawarData,
  extraGames = [],
}) => {
  const [liveTodayResults, setLiveTodayResults] = useState(todayResults);
  const [liveYesterdayResults, setLiveYesterdayResults] =
    useState(yesterdayResults);
  const [liveDisawarData, setLiveDisawarData] = useState(disawarData);
  const [introExpanded, setIntroExpanded] = useState(false);

  useEffect(() => {
    let active = true;

    const refreshResults = async () => {
      try {
        // Refresh the shared external snapshot first; this endpoint only
        // scrapes when its MongoDB cache is at least one minute old.
        await fetch("/api/external-games", { cache: "no-store" });
        const [today, yesterday, disawar] = await Promise.all([
          getTodayResult(),
          getYesterdayResults(),
          getDisawarData(),
        ]);

        if (!active) return;
        setLiveTodayResults(today);
        setLiveYesterdayResults(yesterday);
        setLiveDisawarData(disawar);
      } catch (error) {
        console.error("Failed to refresh live results:", error);
      }
    };

    refreshResults();
    const intervalId = window.setInterval(refreshResults, 60 * 1000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  const currentDate = new Date();
  const { date: formattedDate, year: currentYear } =
    getHomepageDateValues(currentDate);
  const monthName = currentDate.toLocaleString("en-GB", {
    month: "long",
    timeZone: "Asia/Kolkata",
  });
  const currentMonth = monthName.toUpperCase();

  // Get current day of the month
  const currentDay = Number(currentDate.toLocaleString("en-GB", {
    day: "numeric",
    timeZone: "Asia/Kolkata",
  }));

  // Create monthly chart data using centralized config
  const createMonthlyChart = () => {
    const rows = [];
    const monthStr = currentDate.toLocaleString("en-GB", {
      month: "2-digit",
      timeZone: "Asia/Kolkata",
    });

    // Only show rows up to current day
    for (let day = 1; day <= currentDay; day++) {
      const row = { day };
      const dayStr = `${currentYear}-${monthStr}-${String(day).padStart(2, "0")}`;

      GAMES.forEach((game, index) => {
        // Find result for this specific date and game
        const result = monthlyResults.find(
          (r) => r.date === dayStr && r.game === game.key,
        );
        row[`game${index}`] = result ? result.resultNumber : "--";
      });

      rows.push(row);
    }
    return rows;
  };

  const monthlyChartData = createMonthlyChart();
  const featuredTodayResult = [...liveTodayResults]
    .filter(
      (result) =>
        result.game !== "disawer" && isPublishedResult(result.resultNumber),
    )
    .sort(
      (a, b) =>
        GAMES.findIndex((game) => game.key === b.game) -
        GAMES.findIndex((game) => game.key === a.game),
    )[0];
  return (
    <div className="min-h-screen bg-transparent">
      {/* Main Content */}
      <div className="mx-auto">
        {/* Current Featured Game */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 py-2 sm:py-5 shadow-lg shadow-amber-500/20">
            <h1 className="sm:text-3xl text-2xl px-3 lg:text-4xl text-slate-900 font-black tracking-tight">
              Satta King Result Today ({formattedDate}) &amp; Live Chart
            </h1>
          </div>

          <div className="mx-auto max-w-7xl px-4 py-3 text-sm leading-relaxed text-slate-300 sm:px-6 md:py-5 md:text-base">
            <div id="homepage-intro" className={introExpanded ? "" : "line-clamp-2 md:line-clamp-none"}>
            <p>
              Welcome to <strong>sattakingresult1.com</strong>, your fast,
              reliable source for <strong>Satta King Result Today</strong>, daily
              market timings, and complete monthly record charts. Check live
              updates and yesterday’s closing numbers for{" "}
              <strong>
                Disawar, Shirdi Dham, Kaliyar, Delhi Bazar, Shri Ganesh,
                Faridabad, Shakti Peeth, Ghaziabad, Mathura, and Gali
              </strong>{" "}
              on one clean screen.
            </p>
            <p className="mt-4">
              Use the live schedule below to verify today’s declared numbers as
              they update, or scroll down to check the full{" "}
              <strong>{monthName} {currentYear} Record Chart</strong> and past
              yearly logs.
            </p>
            </div>
            <button
              type="button"
              aria-expanded={introExpanded}
              aria-controls="homepage-intro"
              onClick={() => setIntroExpanded((expanded) => !expanded)}
              className="mt-1 inline-flex min-h-11 cursor-pointer items-center rounded-lg px-3 font-semibold text-amber-400 underline decoration-amber-400/40 underline-offset-4 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 md:hidden"
            >
              {introExpanded ? "See less" : "See more"}
            </button>
          </div>
          {/* Live Results Banner */}
          <div className="bg-gradient-to-r from-violet-700 via-violet-600 to-violet-700 py-2">
            <h2 className="px-3 text-lg md:text-xl font-bold italic text-amber-400 text-center">
              SATTA KING LIVE RESULTS TODAY - SATTAKINGRESULT1.COM
            </h2>
          </div>
        </div>

        <GameSection
          data={featuredTodayResult || null}
          setting={setting}
          disawarData={liveDisawarData}
          todayResults={liveTodayResults}
        />
        <SattaResultTable
          todayResults={liveTodayResults}
          yesterdayResults={liveYesterdayResults}
        />

        {/* Chart Grid */}
        <div className="mt-8 px-2 md:px-4">
          <div className="bg-gradient-to-r from-violet-700 to-violet-600 rounded-t-2xl py-5 text-center">
            <h2 className="text-xl sm:text-2xl lg:text-3xl text-white font-bold flex items-center justify-center gap-3">
              <span>📅</span>
              <span>
                SATTA RESULT CHARTS {currentMonth} MONTH {currentYear}
              </span>
              <span>📅</span>
            </h2>
          </div>

          <div className="overflow-x-auto bg-slate-900 rounded-b-2xl shadow-sm border border-slate-700">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-800">
                  <th className="border border-slate-700 px-3 py-3 text-violet-400 text-sm font-bold sticky left-0 bg-slate-800 z-10">
                    S.No
                  </th>
                  {GAMES.map((game, index) => (
                    <th
                      key={index}
                      className="border border-slate-700 px-3 py-3 text-slate-300 text-xs font-semibold whitespace-nowrap"
                    >
                      {game.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {monthlyChartData.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className="hover:bg-slate-700/50 transition-colors duration-200 bg-slate-800/50"
                  >
                    <td className="border border-slate-700 px-3 py-2.5 text-center text-amber-500 text-sm font-bold sticky left-0 bg-slate-800 z-10">
                      {rowIndex + 1}
                    </td>
                    {GAMES.map((_, gameIndex) => (
                      <td
                        key={gameIndex}
                        className="border border-slate-700 px-3 py-2.5 hover:bg-violet-900/30 transition-colors text-center text-violet-400 text-sm font-medium"
                      >
                        {row[`game${gameIndex}`]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <ExtraGamesTable games={extraGames} />

        {/* Additional Content Section */}
        <div className="mt-12 px-2 md:px-4">
          <div className="bg-slate-900 rounded-2xl p-6 md:p-8 shadow-lg border border-slate-700">
            <h2 className="text-2xl md:text-3xl font-bold text-amber-400 mb-4">
              Fast Satta Result – Live Satta King Chart 2026 & Daily Records
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              <span className="font-semibold">sattakingresult1.com</span> is a
              leading online news and media platform providing real-time{" "}
              <strong>live Satta result</strong> updates,{" "}
              <strong>Satta King chart</strong> records, and daily market
              historical data. Designed with a clean, fast-loading, and
              user-friendly interface, our website allows visitors to quickly
              check opening and closing numbers for all major markets in one
              convenient location. Whether you are searching for{" "}
              <strong>today Satta result</strong>, historical month-wise record
              charts, or fast updates,{" "}
              <span className="font-semibold">sattakingresult1.com</span>{" "}
              delivers accurate information as soon as draws are officially
              published.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-amber-400 mb-4 mt-8">
              Real-Time Satta King Today Result Updates
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              Tracking daily market outcomes requires speed and accuracy. Our
              platform updates <strong>live Satta Matka result</strong> data
              automatically throughout the day according to official timing
              schedules. Users can easily track previous results alongside newly
              declared numbers without needing to refresh multiple pages or
              search across different websites.
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-violet-400 mb-4">
              Key Features of Our Platform:
            </h3>
            <ul className="list-disc list-inside text-slate-300 space-y-3 mb-6">
              <li>
                <strong>Superfast Live Updates:</strong> Instant publishing of{" "}
                <strong>daily result updates</strong> as soon as market numbers
                are declared.
              </li>
              <li>
                <strong>Organized Record Tables:</strong> Clear layout comparing
                yesterday's numbers with <strong>today Satta result</strong>{" "}
                data.
              </li>
              <li>
                <strong>Mobile-Optimized Design:</strong> Smooth navigation for
                quick access on smartphones and tablets.
              </li>
              <li>
                <strong>Free Informational Access:</strong> All charts, daily
                logs, and historical archives are completely free to view.
              </li>
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold text-amber-400 mb-4 mt-8">
              Comprehensive Satta King 2026 Record Charts
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              Maintaining an accurate <strong>Satta King 2026 record</strong> is
              essential for users who track past trends and historical patterns.
              Our comprehensive <strong>Satta result chart</strong> archive
              organizes past draw outcomes by year, month, and date, making
              long-term data review simple and accessible.
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-violet-400 mb-4">
              What You Will Find in Our Chart Section:
            </h3>
            <ol className="list-decimal list-inside text-slate-300 space-y-3 mb-6">
              <li>
                <strong>Monthly Result Charts:</strong> Complete month-by-month
                tables showing full daily sequence data for 2026.
              </li>
              <li>
                <strong>Yearly Archives:</strong> Access to historical result
                logs from 2026, 2025, 2024, and earlier years.
              </li>
              <li>
                <strong>Structured Layout:</strong> Clean table format designed
                for easy trend analysis and historical reference.
              </li>
            </ol>
            <p className="text-slate-300 leading-relaxed mb-6">
              By keeping yearly records neatly categorized in structured grids,{" "}
              <span className="font-semibold">sattakingresult1.com</span>{" "}
              eliminates the hassle of searching through fragmented sources to
              find reliable <strong>Satta Matka chart</strong> data.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-amber-400 mb-4 mt-8">
              Why Choose sattakingresult1.com for Daily Results?
            </h2>
            <p className="text-slate-300 leading-relaxed">
              When searching for reliable <strong>fast Satta result</strong>{" "}
              websites, speed and clarity matter most.{" "}
              <span className="font-semibold">sattakingresult1.com</span>{" "}
              aggregates public internet records into a single, organized
              informational database. Users rely on our site because we offer
              non-stop daily updates, organized history charts, and an
              easy-to-read table structure tailored for quick browsing.
            </p>
          </div>
        </div>

        {/* Bottom Decorative */}
        <div className="py-8 flex justify-center">
          <div className="h-1 w-48 bg-gradient-to-r from-transparent via-violet-400 to-transparent rounded-full"></div>
        </div>

        {/* FAQ Section */}
        <SimpleFAQ />
        {/* Footer Spacing */}
        <div className="py-8 flex justify-center">
          <div className="h-1 w-48 bg-gradient-to-r from-transparent via-violet-400 to-transparent rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default SattaDashboard;
