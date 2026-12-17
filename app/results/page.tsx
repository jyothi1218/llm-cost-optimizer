
"use client";

import { useEffect, useState } from "react";

import {
  calculateCost,
  calculateOptimizedCost,
  findModelPricing,
  modelPricing,
  type ModelPricing,
} from "@/lib/pricing";

type Workload = {
  provider: string;
  model: string;
  requests: string;
  inputTokens: string;
  outputTokens: string;
  task: string;
  quality: string;
  cachedShare?: string;
  batchShare?: string;
};

type Recommendation = {
  pricing: ModelPricing;
  monthlyCost: number;
  savings: number;
  savingsPercent: number;
};

const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);

const percentage = (value?: string) => {
  const number = Number(value ?? 0);

  if (!Number.isFinite(number)) return 0;

  return Math.min(100, Math.max(0, number));
};

const getQualityTiers = (quality: string) => {
  switch (quality.toLowerCase()) {
    case "highest quality":
      return ["Flagship"];

    case "lowest cost":
      return ["Small", "Mid-tier"];

    case "balanced":
    default:
      return ["Mid-tier", "Flagship"];
  }
};

export default function ResultsPage() {
  const [workload, setWorkload] = useState<Workload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("workload");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (
          parsed &&
          typeof parsed === "object" &&
          typeof parsed.provider === "string" &&
          typeof parsed.model === "string"
        ) {
          setWorkload(parsed);
        }
      }
    } catch {
      setWorkload(null);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080d18] p-10 text-white">
        <p className="text-slate-400">
          Loading your workload report...
        </p>
      </main>
    );
  }

  if (!workload) {
    return (
      <main className="min-h-screen bg-[#080d18] p-10 text-white">
        <h1 className="text-2xl font-bold">
          No workload found
        </h1>

        <a
          href="/workload"
          className="mt-4 inline-block text-cyan-400 hover:underline"
        >
          Enter your workload →
        </a>
      </main>
    );
  }

  const requests = Number(workload.requests);
  const inputTokens = Number(workload.inputTokens);
  const outputTokens = Number(workload.outputTokens);

  const validWorkload =
    Number.isFinite(requests) &&
    Number.isFinite(inputTokens) &&
    Number.isFinite(outputTokens) &&
    requests > 0 &&
    inputTokens >= 0 &&
    outputTokens >= 0 &&
    Number.isFinite(requests * inputTokens) &&
    Number.isFinite(requests * outputTokens);

  const inputTotal = validWorkload
    ? requests * inputTokens
    : 0;

  const outputTotal = validWorkload
    ? requests * outputTokens
    : 0;

  const cachedShare = percentage(workload.cachedShare);
  const batchShare = percentage(workload.batchShare);

  const pricing = findModelPricing(
    workload.provider,
    workload.model
  );

  const cost =
    pricing && validWorkload
      ? calculateCost(inputTotal, outputTotal, pricing)
      : null;

  const optimizedCost =
    pricing && validWorkload
      ? calculateOptimizedCost(
          inputTotal,
          outputTotal,
          pricing,
          cachedShare,
          batchShare
        )
      : null;

  // ==========================================
  // INDIVIDUAL OPTIMIZATION COMPARISONS
  // ==========================================

  const cachingOnly =
    pricing && validWorkload
      ? calculateOptimizedCost(
          inputTotal,
          outputTotal,
          pricing,
          cachedShare,
          0
        )
      : null;

  const batchOnly =
    pricing && validWorkload
      ? calculateOptimizedCost(
          inputTotal,
          outputTotal,
          pricing,
          0,
          batchShare
        )
      : null;

  const combinedOptimization = optimizedCost;

  // ==========================================
  // MODEL RECOMMENDATIONS
  // ==========================================

  const qualityTiers = getQualityTiers(workload.quality);

  const recommendations: Recommendation[] =
    pricing && optimizedCost && validWorkload
      ? modelPricing
          .filter((item) => {
            const sameModel =
              item.provider.toLowerCase() ===
                workload.provider.trim().toLowerCase() &&
              item.model.toLowerCase() ===
                workload.model.trim().toLowerCase();

            return (
              !sameModel &&
              qualityTiers.includes(item.tier)
            );
          })
          .map((item) => {
            const result = calculateOptimizedCost(
              inputTotal,
              outputTotal,
              item,
              cachedShare,
              batchShare
            );

            const savings =
              optimizedCost.optimizedCost -
              result.optimizedCost;

            const savingsPercent =
              optimizedCost.optimizedCost > 0
                ? (savings / optimizedCost.optimizedCost) * 100
                : 0;

            return {
              pricing: item,
              monthlyCost: result.optimizedCost,
              savings,
              savingsPercent,
            };
          })
          .filter((item) => Number.isFinite(item.monthlyCost))
          .sort((a, b) => a.monthlyCost - b.monthlyCost)
          .slice(0, 3)
      : [];

  return (
    <main className="min-h-screen bg-[#080d18] px-6 py-12 text-white">
      <div className="mx-auto max-w-4xl">

        <a
          href="/workload"
          className="text-cyan-400 hover:underline"
        >
          ← Edit workload
        </a>

        <p className="mt-8 font-semibold uppercase tracking-widest text-cyan-400">
          Workload report
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          Your AI workload summary
        </h1>

        <p className="mt-4 text-slate-400">
          Your workload details and estimated API costs are shown below.
        </p>

        {/* WORKLOAD SUMMARY */}

        <div className="mt-10 grid gap-5 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-700 bg-[#111a2b] p-7">
            <p className="text-sm text-slate-400">
              Current provider
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              {workload.provider}
            </h2>

            <p className="mt-6 text-sm text-slate-400">
              Current model
            </p>

            <p className="mt-2 text-xl font-semibold">
              {workload.model}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-[#111a2b] p-7">
            <p className="text-sm text-slate-400">
              Monthly requests
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {requests.toLocaleString()}
            </h2>

            <p className="mt-6 text-sm text-slate-400">
              Main task
            </p>

            <p className="mt-2 text-xl font-semibold">
              {workload.task}
            </p>
          </div>

        </div>

        {/* TOKEN USAGE */}

        <div className="mt-6 rounded-2xl border border-slate-700 bg-[#111a2b] p-7">

          <h2 className="text-xl font-bold">
            Monthly token usage
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2">

            <div>
              <p className="text-sm text-slate-400">
                Total input tokens
              </p>

              <p className="mt-2 text-2xl font-bold text-cyan-400">
                {inputTotal.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Total output tokens
              </p>

              <p className="mt-2 text-2xl font-bold text-cyan-400">
                {outputTotal.toLocaleString()}
              </p>
            </div>

          </div>

          <div className="mt-6 border-t border-slate-700 pt-6">
            <p className="text-sm text-slate-400">
              Required response quality
            </p>

            <p className="mt-2 font-semibold">
              {workload.quality}
            </p>
          </div>

        </div>

        {/* OPTIMIZATION OPPORTUNITIES */}

        <div className="mt-6 rounded-2xl border border-slate-700 bg-[#111a2b] p-7">

          <h2 className="text-xl font-bold">
            Optimization opportunities
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Potential eligibility for caching and batch processing.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">

            <div className="rounded-xl bg-[#080d18] p-5">
              <p className="text-sm text-slate-400">
                Repeated-prefix share
              </p>

              <p className="mt-2 text-3xl font-bold text-cyan-400">
                {cachedShare}%
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Input tokens that may benefit from prompt caching.
              </p>
            </div>

            <div className="rounded-xl bg-[#080d18] p-5">
              <p className="text-sm text-slate-400">
                Batch-eligible share
              </p>

              <p className="mt-2 text-3xl font-bold text-cyan-400">
                {batchShare}%
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Requests suitable for asynchronous batch processing.
              </p>
            </div>

          </div>
        </div>

        {/* COST CALCULATION */}

        <div className="mt-6 rounded-2xl border border-cyan-400/30 bg-[#111a2b] p-7">

          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Cost calculation
          </p>

          <h2 className="mt-3 text-xl font-bold">
            Estimated monthly AI spending
          </h2>

          {cost && optimizedCost && pricing ? (
            <>

              <p className="mt-4 text-4xl font-bold text-white">
                {money(cost.totalCost)}
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Current estimated monthly cost before optimization
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                <div className="rounded-xl bg-[#080d18] p-4">
                  <p className="text-sm text-slate-400">
                    Input token cost
                  </p>

                  <p className="mt-2 text-xl font-semibold">
                    {money(cost.inputCost)}
                  </p>
                </div>

                <div className="rounded-xl bg-[#080d18] p-4">
                  <p className="text-sm text-slate-400">
                    Output token cost
                  </p>

                  <p className="mt-2 text-xl font-semibold">
                    {money(cost.outputCost)}
                  </p>
                </div>

              </div>

              {/* OPTIMIZATION RESULTS */}

              <div className="mt-7 rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-5">

                <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
                  After optimization
                </p>

                <p className="mt-3 text-3xl font-bold text-emerald-400">
                  {money(optimizedCost.optimizedCost)}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Estimated optimized monthly spending
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">

                  <div>
                    <p className="text-sm text-slate-400">
                      Caching savings
                    </p>

                    <p className="mt-1 text-xl font-semibold">
                      {money(optimizedCost.cachingSavings)}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">
                      Batch savings
                    </p>

                    <p className="mt-1 text-xl font-semibold">
                      {money(optimizedCost.batchSavings)}
                    </p>
                  </div>

                </div>

                <div className="mt-5 border-t border-slate-700 pt-5">

                  <p className="text-sm text-slate-400">
                    Total estimated monthly savings
                  </p>

                  <p className="mt-2 text-2xl font-bold text-emerald-400">
                    {money(optimizedCost.totalSavings)}
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    Estimated annual savings:{" "}
                    <span className="font-semibold text-emerald-300">
                      {money(optimizedCost.totalSavings * 12)}
                    </span>
                  </p>

                </div>
              </div>

              {/* ANNUAL COST */}

              <div className="mt-5 rounded-xl border border-slate-700 bg-[#080d18] p-5">

                <p className="text-sm text-slate-400">
                  Annual spending after optimization
                </p>

                <p className="mt-2 text-2xl font-bold text-cyan-400">
                  {money(optimizedCost.optimizedCost * 12)}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  Estimated monthly optimized cost multiplied by 12.
                </p>

              </div>

              <p className="mt-5 text-sm text-slate-400">
                Pricing used: ${pricing.inputPrice} per million input tokens
                and ${pricing.outputPrice} per million output tokens.
              </p>

              <a
                href={pricing.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm text-cyan-400 hover:underline"
              >
                View provider pricing source →
              </a>

              <p className="mt-5 text-xs leading-6 text-slate-500">
                This is an estimate, not a guaranteed bill. Actual savings
                depend on cache hits, batch availability, provider rules,
                cache-write costs, and workload compatibility. The calculation
                treats cached and batch traffic as separate groups.
              </p>

            </>
          ) : (
            <p className="mt-4 leading-7 text-amber-300">
              {!validWorkload
                ? "Please enter valid workload values and try again."
                : "Pricing for this exact provider and model is not available in our catalogue yet. Please select a supported model."}
            </p>
          )}

        </div>

        {/* NEW: OPTIMIZATION BREAKDOWN */}

        {cost && cachingOnly && batchOnly && combinedOptimization && (
          <div className="mt-6 rounded-2xl border border-cyan-400/30 bg-[#111a2b] p-7">

            <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
              Optimization analysis
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              Optimization breakdown
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Compare how much you could save by applying each optimization
              separately and then combining them.
            </p>

            <div className="mt-6 space-y-4">

              {/* BASELINE */}

              <div className="rounded-xl border border-slate-700 bg-[#080d18] p-5">
                <p className="text-sm text-slate-400">
                  1. Current model without optimization
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {money(cost.totalCost)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Baseline monthly spending.
                </p>
              </div>

              {/* CACHING ONLY */}

              <div className="rounded-xl border border-slate-700 bg-[#080d18] p-5">
                <p className="text-sm text-slate-400">
                  2. Prompt caching only
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {money(cachingOnly.optimizedCost)}
                </p>

                <p className="mt-2 text-sm text-emerald-400">
                  Estimated savings: {money(cachingOnly.totalSavings)}
                </p>

               <p className="mt-1 text-xs leading-5 text-slate-500">
  Standalone caching scenario using your {cachedShare}% repeated-prefix
  share, without batch processing. In the combined estimate, caching
  savings are lower because batch-eligible traffic is calculated separately.
</p>
              </div>

              {/* BATCH ONLY */}

              <div className="rounded-xl border border-slate-700 bg-[#080d18] p-5">
                <p className="text-sm text-slate-400">
                  3. Batch processing only
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {money(batchOnly.optimizedCost)}
                </p>

                <p className="mt-2 text-sm text-emerald-400">
                  Estimated savings: {money(batchOnly.totalSavings)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Uses your batch-eligible share of {batchShare}%.
                  Savings apply only if the selected model has a configured
                  batch discount.
                </p>
              </div>

              {/* COMBINED */}

              <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-5">
                <p className="text-sm font-semibold text-emerald-300">
                  4. Combined caching and batch processing
                </p>

                <p className="mt-2 text-3xl font-bold text-emerald-400">
                  {money(combinedOptimization.optimizedCost)}
                </p>

                <p className="mt-2 text-sm text-emerald-300">
                  Total estimated savings:{" "}
                  {money(combinedOptimization.totalSavings)}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Both methods are applied to separate traffic groups
                  to avoid double counting.
                </p>
              </div>

            </div>

            <div className="mt-6 border-t border-slate-700 pt-5">

              <p className="text-sm font-semibold text-slate-200">
                What does this comparison tell you?
              </p>

              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-400">
                <li>
                  • Prompt caching can reduce costs when repeated input
                  prefixes receive cache hits.
                </li>
                <li>
                  • Batch processing can reduce costs for eligible
                  asynchronous requests when the provider offers a discount.
                </li>
                <li>
                  • Combining both methods may provide additional savings,
                  depending on provider eligibility and workload patterns.
                </li>
              </ul>

            </div>

          </div>
        )}

        {/* MODEL RECOMMENDATIONS */}

        <div className="mt-6 rounded-2xl border border-cyan-400/30 bg-[#111a2b] p-7">

          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Smart model comparison
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            Recommended alternative models
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            These alternatives are ranked by estimated optimized cost.
            Recommendations use your selected quality preference and the
            model tiers in our pricing catalogue.
          </p>

          {recommendations.length > 0 ? (

            <div className="mt-6 space-y-4">

              {recommendations.map((item, index) => (

                <div
                  key={`${item.pricing.provider}-${item.pricing.model}`}
                  className="rounded-xl border border-slate-700 bg-[#080d18] p-5"
                >

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                        Recommendation {index + 1}
                      </p>

                      <h3 className="mt-2 text-lg font-bold">
                        {item.pricing.model}
                      </h3>

                      <p className="mt-1 text-sm text-slate-400">
                        {item.pricing.provider}
                      </p>
                    </div>

                    <span className="rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-300">
                      {item.pricing.tier}
                    </span>

                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">

                    <div>
                      <p className="text-sm text-slate-400">
                        Estimated monthly cost
                      </p>

                      <p className="mt-1 text-2xl font-bold">
                        {money(item.monthlyCost)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-slate-400">
                        Difference vs current model
                      </p>

                      <p
                        className={`mt-1 text-xl font-bold ${
                          item.savings > 0
                            ? "text-emerald-400"
                            : item.savings < 0
                              ? "text-amber-400"
                              : "text-slate-300"
                        }`}
                      >
                        {item.savings > 0
                          ? `${money(item.savings)} cheaper`
                          : item.savings < 0
                            ? `${money(Math.abs(item.savings))} more`
                            : "Same cost"}
                      </p>

                      {item.savings > 0 && (
                        <p className="mt-1 text-xs text-emerald-300">
                          {item.savingsPercent.toFixed(1)}% estimated savings
                        </p>
                      )}
                    </div>

                  </div>

                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    {item.pricing.note ??
                      "Estimated using the listed standard model pricing."}
                  </p>

                  <a
                    href={item.pricing.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm text-cyan-400 hover:underline"
                  >
                    View pricing source →
                  </a>

                </div>

              ))}

            </div>

          ) : (

            <div className="mt-6 rounded-xl border border-slate-700 bg-[#080d18] p-5">

              <p className="font-semibold text-slate-200">
                No eligible alternative models found.
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                There are no other models in the current catalogue matching
                your selected quality tier. Try another quality preference
                or add more models to the catalogue.
              </p>

            </div>

          )}

          <p className="mt-5 text-xs leading-6 text-slate-500">
            Important: A lower estimated price does not guarantee equivalent
            response quality. Test recommended models against your actual
            workload before switching. Quality tiers are catalogue labels,
            not independently verified benchmark results.
          </p>

        </div>

      </div>
    </main>
  );
}
