import { GAMES } from "@/utils/gameConfig";

export default function MonthlyRecordCharts({ year, months }) {
  return (
    <section className="my-8 space-y-8" aria-label={`${year} monthly record charts`}>
      <h2 className="text-center text-2xl font-bold text-violet-400 md:text-3xl">
        Full {year} Monthly Record Charts
      </h2>
      <nav aria-label="Jump to month" className="flex flex-wrap justify-center gap-2">
        {months.map((month) => (
          <a key={month.month} href={`#chart-${year}-${month.month}`}
            className="rounded-lg border border-violet-500/40 px-3 py-2 text-sm text-violet-200 hover:bg-violet-600/30">
            {month.name}
          </a>
        ))}
      </nav>
      <p className="text-center text-sm text-slate-400">
        Each table shows all markets for one month. Swipe sideways to see every market. -- means no published result.
      </p>
      {months.map((month) => (
        <section key={month.month} id={`chart-${year}-${month.month}`} className="scroll-mt-20">
          <h3 className="rounded-t-2xl bg-gradient-to-r from-violet-700 to-violet-600 px-4 py-4 text-center text-xl font-bold text-white">
            {month.name} {year} Record Chart
          </h3>
          <div className="overflow-x-auto rounded-b-2xl border border-slate-700"
            role="region" aria-label={`${month.name} ${year} results`} tabIndex={0}>
            <table className="w-full border-collapse text-center text-sm">
              <caption className="sr-only">Daily results for all markets in {month.name} {year}</caption>
              <thead>
                <tr className="bg-slate-800">
                  <th scope="col" className="sticky left-0 z-10 border border-slate-700 bg-slate-800 px-3 py-3 text-amber-400">Date</th>
                  {GAMES.map((game) => (
                    <th scope="col" key={game.key} className="min-w-24 border border-slate-700 px-3 py-3 text-violet-200">{game.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {month.rows.map((row) => (
                  <tr key={row.day} className="bg-slate-900 odd:bg-slate-800/50">
                    <th scope="row" className="sticky left-0 z-10 border border-slate-700 bg-slate-800 px-3 py-2 font-bold text-amber-400">{row.day}</th>
                    {GAMES.map((game) => (
                      <td key={game.key} className="border border-slate-700 px-3 py-2 font-semibold text-slate-200">{row.results[game.key] ?? "--"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </section>
  );
}
