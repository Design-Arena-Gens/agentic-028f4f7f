import { portfolioModel } from "@/data/portfolio";
import { formatCurrency, formatPercent } from "@/lib/format";

export default function Home() {
  const currentIncome = portfolioModel.totalCapital * portfolioModel.totalYield;
  const incomeSurplus = currentIncome - portfolioModel.annualIncomeNeed;
  const incomeCoverage =
    portfolioModel.annualIncomeNeed === 0
      ? 0
      : currentIncome / portfolioModel.annualIncomeNeed;

  return (
    <div className="bg-slate-950">
      <div className="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-20 text-slate-100">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#1e293b,_transparent_55%)]" />
        </div>
        <main className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6">
          <header className="flex flex-col gap-6 lg:grid lg:grid-cols-[1.6fr,1fr] lg:items-end">
            <div className="space-y-6">
              <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Income Flywheel Blueprint
              </span>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                $2.5M Multi-Asset Portfolio Targeting $120K Annual Cash Flow
              </h1>
              <p className="max-w-2xl text-lg text-slate-300">
                Built to deliver dependable income today and compounding growth
                tomorrow. Surplus yield above the $120K annual draw is
                auto-reinvested to accelerate capital appreciation and future
                distributions.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-emerald-500/10">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Flywheel Snapshot
              </p>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Current Portfolio Value</span>
                  <span className="font-semibold text-white">
                    {formatCurrency(portfolioModel.totalCapital)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Annual Income Capacity</span>
                  <span className="font-semibold text-white">
                    {formatCurrency(currentIncome)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Income Coverage Ratio</span>
                  <span className="font-semibold text-white">
                    {formatPercent(incomeCoverage)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Reinvestable Surplus</span>
                  <span className="font-semibold text-emerald-400">
                    {formatCurrency(incomeSurplus)}
                  </span>
                </div>
              </div>
            </div>
          </header>

          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Blended Yield
              </p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {formatPercent(portfolioModel.totalYield)}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Drives baseline cash flow while preserving coverage cushion.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Expected Total Return
              </p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {formatPercent(portfolioModel.weightedExpectedReturn)}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Weighted forward outlook combining yield and appreciation.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Dividend Growth Engine
              </p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {formatPercent(portfolioModel.weightedDividendGrowth)}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Projected organic income growth before reinvestment.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Backtested CAGR
              </p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {formatPercent(portfolioModel.backtest.cagr)}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                10-year historical blend inclusive of reinvested surplus.
              </p>
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[1.2fr,1fr]">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-white">
                Strategy Pillars
              </h2>
              <div className="space-y-5 text-sm leading-relaxed text-slate-300">
                <p>
                  <span className="font-semibold text-white">
                    Income Flywheel:
                  </span>{" "}
                  High-yield sleeves (JEPI, ARCC, UTF) comfortably exceed the
                  $120K requirement. Surplus distributions are redeployed into
                  growth-focused positions, compounding the base payout.
                </p>
                <p>
                  <span className="font-semibold text-white">
                    Quality Growth Core:
                  </span>{" "}
                  Dividend growth and total market exposure (SCHD, VTI) compound
                  retained earnings, defending purchasing power and fueling
                  future raises.
                </p>
                <p>
                  <span className="font-semibold text-white">
                    Real Assets & Bonds:
                  </span>{" "}
                  VNQ and BND balance equity risk, dampen drawdowns, and provide
                  dry powder for opportunistic rebalancing.
                </p>
                <p>
                  <span className="font-semibold text-white">
                    Dynamic Reinvestment:
                  </span>{" "}
                  Any income above the required draw is reinvested into
                  undervalued sleeves, turning cash flow into accelerant for
                  long-term growth.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-900/20 p-6 shadow-inner shadow-emerald-500/20">
              <h3 className="text-lg font-semibold text-white">
                Cash Flow Stack
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="flex justify-between">
                  <span>Income Requirement</span>
                  <span>
                    {formatCurrency(portfolioModel.annualIncomeNeed)}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Portfolio Income Capacity</span>
                  <span>{formatCurrency(currentIncome)}</span>
                </li>
                <li className="flex justify-between">
                  <span>Surplus Reinvested</span>
                  <span className="text-emerald-400">
                    {formatCurrency(incomeSurplus)}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Current Yield on Cost</span>
                  <span>{formatPercent(portfolioModel.totalYield)}</span>
                </li>
                <li className="flex justify-between">
                  <span>Projected Raise Next Year</span>
                  <span>
                    {formatCurrency(
                      currentIncome *
                        (1 + portfolioModel.weightedDividendGrowth),
                    )}
                  </span>
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">
                  Recommended Allocation
                </h2>
                <p className="text-sm text-slate-400">
                  Purpose-built mix balancing dependable yield, dividend growth,
                  and diversification.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50">
              <table className="min-w-full divide-y divide-slate-800 text-sm">
                <thead className="bg-slate-900/70 text-xs uppercase tracking-wide text-slate-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Sleeve</th>
                    <th className="px-4 py-3 text-left font-semibold">Ticker</th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Weight
                    </th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Capital
                    </th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Yield
                    </th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Annual Income
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {portfolioModel.allocations.map((allocation) => (
                    <tr key={allocation.ticker} className="hover:bg-slate-900/30">
                      <td className="px-4 py-4 align-top font-semibold text-white">
                        {allocation.name}
                        <p className="mt-1 text-xs font-normal text-slate-400">
                          {allocation.role}
                        </p>
                      </td>
                      <td className="px-4 py-4 align-top text-slate-200">
                        {allocation.ticker}
                      </td>
                      <td className="px-4 py-4 align-top text-right text-slate-200">
                        {formatPercent(allocation.weight)}
                      </td>
                      <td className="px-4 py-4 align-top text-right text-slate-200">
                        {formatCurrency(allocation.capital)}
                      </td>
                      <td className="px-4 py-4 align-top text-right text-slate-200">
                        {formatPercent(allocation.yield)}
                      </td>
                      <td className="px-4 py-4 align-top text-right font-semibold text-emerald-400">
                        {formatCurrency(allocation.annualIncome)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-900/60 text-sm font-semibold text-slate-200">
                  <tr>
                    <td className="px-4 py-3" colSpan={2}>
                      Totals
                    </td>
                    <td className="px-4 py-3 text-right">
                      {formatPercent(1)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {formatCurrency(portfolioModel.totalCapital)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {formatPercent(portfolioModel.totalYield)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {formatCurrency(currentIncome)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">
                  Backtest: 2014 – 2023
                </h2>
                <p className="text-sm text-slate-400">
                  Shows cash flow coverage and reinvestment impact over the past
                  decade with a constant $120K withdrawal.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-right text-xs text-slate-300">
                Ending Value:{" "}
                <span className="text-base font-semibold text-white">
                  {formatCurrency(portfolioModel.backtest.endingValue)}
                </span>
                <br />
                Surplus Reinvested:{" "}
                <span className="font-semibold text-emerald-400">
                  {formatCurrency(portfolioModel.backtest.cumulativeReinvested)}
                </span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50">
              <table className="min-w-full divide-y divide-slate-800 text-sm">
                <thead className="bg-slate-900/70 text-xs uppercase tracking-wide text-slate-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Year</th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Start Value
                    </th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Income Generated
                    </th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Income Taken
                    </th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Reinvested
                    </th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Ending Value
                    </th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Total Return
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {portfolioModel.backtest.points.map((point) => (
                    <tr key={point.year} className="hover:bg-slate-900/30">
                      <td className="px-4 py-3 text-slate-200">{point.year}</td>
                      <td className="px-4 py-3 text-right text-slate-200">
                        {formatCurrency(point.startValue)}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-200">
                        {formatCurrency(point.incomeGenerated)}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-200">
                        {formatCurrency(point.incomeTaken)}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-emerald-400">
                        {formatCurrency(point.reinvestedIncome)}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-200">
                        {formatCurrency(point.endValue)}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-200">
                        {formatPercent(point.totalReturn)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-6 pb-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">
                  5-Year Forward Outlook
                </h2>
                <p className="text-sm text-slate-400">
                  Scenario analysis projecting capital and income trajectories
                  with the flywheel reinvestment policy.
                </p>
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {portfolioModel.forecast.map((scenario) => (
                <div
                  key={scenario.key}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50"
                >
                  <div className="border-b border-slate-800 bg-slate-900/70 p-5">
                    <h3 className="text-lg font-semibold text-white">
                      {scenario.label}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {scenario.description}
                    </p>
                    <div className="mt-4 space-y-1 text-sm text-slate-300">
                      <div className="flex justify-between">
                        <span>CAGR</span>
                        <span className="font-semibold text-white">
                          {formatPercent(scenario.cagr)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Ending Value</span>
                        <span className="font-semibold text-white">
                          {formatCurrency(scenario.endingValue)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Reinvested Surplus</span>
                        <span className="font-semibold text-emerald-400">
                          {formatCurrency(scenario.cumulativeReinvested)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-800 text-xs">
                      <thead className="bg-slate-900/70 uppercase tracking-wide text-slate-400">
                        <tr>
                          <th className="px-3 py-2 text-left font-semibold">
                            Year
                          </th>
                          <th className="px-3 py-2 text-right font-semibold">
                            Income
                          </th>
                          <th className="px-3 py-2 text-right font-semibold">
                            Taken
                          </th>
                          <th className="px-3 py-2 text-right font-semibold">
                            Reinvested
                          </th>
                          <th className="px-3 py-2 text-right font-semibold">
                            Ending
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-slate-200">
                        {scenario.points.map((point) => (
                          <tr key={point.year} className="hover:bg-slate-900/30">
                            <td className="px-3 py-2">{point.year}</td>
                            <td className="px-3 py-2 text-right">
                              {formatCurrency(point.incomeGenerated)}
                            </td>
                            <td className="px-3 py-2 text-right">
                              {formatCurrency(point.incomeTaken)}
                            </td>
                            <td className="px-3 py-2 text-right text-emerald-400">
                              {formatCurrency(point.reinvestedIncome)}
                            </td>
                            <td className="px-3 py-2 text-right">
                              {formatCurrency(point.endValue)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
