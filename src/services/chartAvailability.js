import { cache } from "react";
import { connectDB } from "@/lib/db";
import Result from "@/models/Result";
import { GAMES, normalizeGameKey } from "@/utils/gameConfig";
import { isPublishedResult } from "@/utils/publishedResult";
import { getExtraGamesMonthlyArchive } from "@/services/extraGameService";

export const ARCHIVE_CHART_KEYS = {
  disawer: "dswr",
  "delhi-bazar": "dlbz",
  "shri-ganesh": "srgn",
  faridabad: "frbd",
  gaziyabad: "gzbd",
  gali: "gali",
};

// Advertise only charts with actual results, including the January/February
// archive used by the yearly chart page.
export const getAvailableCharts = cache(async () => {
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear - 1];
  const [records, ...archives] = await Promise.all([
    (async () => {
      await connectDB();
      return Result.aggregate([
        { $match: {
          date: { $gte: `${currentYear - 1}-01-01`, $lte: `${currentYear}-12-31` },
          resultNumber: { $regex: /^\s*\d{1,3}\s*$/ },
        } },
        { $group: { _id: { game: "$game", year: { $substrBytes: ["$date", 0, 4] } } } },
      ]);
    })(),
    ...years.flatMap((year) => [1, 2].map(async (month) => ({
      year,
      archive: await getExtraGamesMonthlyArchive(year, month).catch(() => null),
    }))),
  ]);

  const available = new Set(records.map(({ _id }) =>
    `${normalizeGameKey(_id.game)}|${_id.year}`,
  ));
  for (const { year, archive } of archives) {
    for (const [game, field] of Object.entries(ARCHIVE_CHART_KEYS)) {
      if (archive?.chart?.rows?.some((row) => isPublishedResult(row.results?.[field]))) {
        available.add(`${game}|${year}`);
      }
    }
  }

  return GAMES.flatMap((game) => years
    .filter((year) => available.has(`${game.key}|${year}`))
    .map((year) => ({
      game: game.key,
      year,
      slug: `${game.key}-yearly-chart-${year}`,
    })),
  );
});
