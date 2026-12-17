import { GAMES, normalizeGameKey } from "@/utils/gameConfig";
import { isPublishedResult } from "@/utils/publishedResult";

const ARCHIVE_FIELDS = {
  dswr: "disawer", dlbz: "delhi-bazar", srgn: "shri-ganesh",
  frbd: "faridabad", gzbd: "gaziyabad", gali: "gali",
};

export function buildMonthlyRecordCharts(year, results = [], archiveRows = []) {
  const validGames = new Set(GAMES.map((game) => game.key));
  const byDate = new Map();
  const addResult = (date, game, value) => {
    if (!validGames.has(game) || !isPublishedResult(value)) return;
    if (!byDate.has(date)) byDate.set(date, {});
    byDate.get(date)[game] = String(value).trim();
  };

  // Archive values fill gaps; results in the site's database take precedence.
  for (const row of archiveRows) {
    for (const [field, game] of Object.entries(ARCHIVE_FIELDS)) {
      addResult(row.date, game, row.results?.[field]);
    }
  }
  for (const result of results) {
    addResult(result.date, normalizeGameKey(result.game), result.resultNumber);
  }

  return Array.from({ length: 12 }, (_, index) => {
    const month = index + 1;
    const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
    return {
      month,
      name: new Date(Date.UTC(year, index, 1)).toLocaleString("en-GB", {
        month: "long", timeZone: "UTC",
      }),
      rows: Array.from({ length: days }, (_, dayIndex) => {
        const day = dayIndex + 1;
        const date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        return { day, results: byDate.get(date) || {} };
      }),
    };
  });
}
