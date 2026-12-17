import React from "react";
import ChartOne from "./ChartOne";
import { getAvailableCharts } from "@/services/chartAvailability";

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
  const charts = await getAvailableCharts();
  return <ChartOne charts={charts} />;
};

export default page;

export const revalidate = 300;
