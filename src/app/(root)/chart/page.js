import React from "react";
import ChartOne from "./ChartOne";
import { getAvailableCharts } from "@/services/chartAvailability";
import { connectDB } from "@/lib/db";
import Result from "@/models/Result";
import { getExtraGamesYearlyArchive } from "@/services/extraGameService";
import { buildMonthlyRecordCharts } from "@/utils/monthlyRecordCharts";
import MonthlyRecordCharts from "@/components/MonthlyRecordCharts";

const chartTitle = "Satta King Complete Record Charts - SttaKingResult1.Com";
const chartDescription =
  "Check complete Satta King yearly charts for 2026 and 2025. View monthly record tables for Disawar, Gali, Faridabad, Ghaziabad, Delhi Bazar, and Shri Ganesh.";

export const metadata = {
  title: { absolute: chartTitle },
  description: chartDescription,
  keywords: [
    "satta chart",
    "disawer chart",
    "gali chart",
    "faridabad chart",
    "satta matka chart",
    "yearly chart",
    "satta king chart",
  ],
  openGraph: {
    title: chartTitle,
    description: chartDescription,
    url: "/chart",
  },
  twitter: {
    card: "summary_large_image",
    title: chartTitle,
    description: chartDescription,
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.sattakingresult1.com"}/chart`,
  },
};

const page = async () => {
  const year = 2026;
  const [charts, results, archive] = await Promise.all([
    getAvailableCharts(),
    (async () => {
      await connectDB();
      return Result.find({ date: { $gte: `${year}-01-01`, $lte: `${year}-12-31` } })
        .sort({ updatedAt: 1 }).lean();
    })(),
    getExtraGamesYearlyArchive(year).catch(() => ({ chart: { rows: [] } })),
  ]);
  const months = buildMonthlyRecordCharts(year, results, archive.chart.rows);
  return (
    <ChartOne charts={charts}>
      <MonthlyRecordCharts year={year} months={months} />
    </ChartOne>
  );
};

export default page;

export const revalidate = 300;
