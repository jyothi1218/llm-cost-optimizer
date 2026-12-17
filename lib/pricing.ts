
export type ModelPricing = {
  provider: string;
  model: string;
  tier: "Flagship" | "Mid-tier" | "Small";
  inputPrice: number;
  outputPrice: number;
  cachedInputPrice?: number;
  batchDiscountPercent?: number;
  source: string;
  note?: string;
};

export type CostResult = {
  inputCost: number;
  outputCost: number;
  totalCost: number;
};

export type OptimizedCostResult = {
  baselineCost: number;
  optimizedCost: number;
  cachingSavings: number;
  batchSavings: number;
  totalSavings: number;
  inputCost: number;
  outputCost: number;
};

// All prices are USD per 1 million tokens.
// Prices represent standard API rates unless specified.
// Check official pricing pages before purchasing.

const OPENAI_SOURCE =
  "https://developers.openai.com/api/docs/pricing";

const ANTHROPIC_SOURCE =
  "https://platform.claude.com/docs/en/about-claude/pricing";

const GEMINI_SOURCE =
  "https://ai.google.dev/gemini-api/docs/pricing";

const MISTRAL_SOURCE =
  "https://docs.mistral.ai/inference/pricing";

const DEEPSEEK_SOURCE =
  "https://api-docs.deepseek.com/quick_start/pricing/";

const GROQ_SOURCE =
  "https://console.groq.com/docs/models";

// MODEL PRICING CATALOGUE

export const modelPricing: ModelPricing[] = [
  // OPENAI

  {
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    tier: "Flagship",
    inputPrice: 8,
    outputPrice: 40,
    cachedInputPrice: 0.4,
    batchDiscountPercent: 50,
    source: OPENAI_SOURCE,
    note:
      "Standard short-context pricing. Batch API rates are 50% of standard. " +
      "Long-context pricing and cache-write charges are excluded.",
  },
  {
    provider: "OpenAI",
    model: "gpt-6.2-sol",
    tier: "Mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    batchDiscountPercent: 50,
    source: OPENAI_SOURCE,
    note:
      "Standard pricing. Batch API rates are 50% of standard. " +
      "Cache-write charges are excluded.",
  },
  {
    provider: "OpenAI",
    model: "gpt-6-luna",
    tier: "Small",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cachedInputPrice: 0.01,
    batchDiscountPercent: 50,
    source: OPENAI_SOURCE,
    note:
      "Standard pricing. Batch API rates are 50% of standard. " +
      "Cache-write charges are excluded.",
  },
  {
    provider: "OpenAI",
    model: "GPT-4o",
    tier: "Mid-tier",
    inputPrice: 4.25,
    outputPrice: 17,
    cachedInputPrice: 2.125,
    batchDiscountPercent: 50,
    source: OPENAI_SOURCE,
    note:
      "Deprecated legacy model. Retained for existing workload estimates. " +
      "Batch discount estimated at 50%. Cache-write charges are excluded.",
  },

  // ANTHROPIC

  {
    provider: "Anthropic",
    model: "Claude Opus 5.5",
    tier: "Flagship",
    inputPrice: 4,
    outputPrice: 20,
    cachedInputPrice: 0.2,
    batchDiscountPercent: 50,
    source: ANTHROPIC_SOURCE,
    note:
      "Standard pricing. Batch API provides a 50% discount. " +
      "Cache creation charges are excluded.",
  },
  {
    provider: "Anthropic",
    model: "Claude Sonnet 5.5",
    tier: "Mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    batchDiscountPercent: 50,
    source: ANTHROPIC_SOURCE,
    note:
      "Standard pricing. Batch API provides a 50% discount. " +
      "Cache creation charges are excluded.",
  },
  {
    provider: "Anthropic",
    model: "Claude Haiku 5.5",
    tier: "Small",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cachedInputPrice: 0.01,
    batchDiscountPercent: 50,
    source: ANTHROPIC_SOURCE,
    note:
      "Standard pricing for prompts up to 100K tokens. " +
      "Prompts over 100K tokens have higher rates. " +
      "Batch API provides a 50% discount. " +
      "Cache creation charges are excluded.",
  },

  // GOOGLE GEMINI

  {
    provider: "Google Gemini",
    model: "Gemini 3.1 Pro Preview",
    tier: "Flagship",
    inputPrice: 2,
    outputPrice: 12,
    cachedInputPrice: 0.2,
    batchDiscountPercent: 50,
    source: GEMINI_SOURCE,
    note:
      "Standard pricing for prompts up to 200K tokens. " +
      "Higher-context pricing and cache storage charges are excluded. " +
      "Batch API discount is 50%.",
  },
  {
    provider: "Google Gemini",
    model: "Gemini 3.5 Flash-Lite",
    tier: "Mid-tier",
    inputPrice: 0.3,
    outputPrice: 2.5,
    cachedInputPrice: 0.03,
    batchDiscountPercent: 50,
    source: GEMINI_SOURCE,
    note:
      "Standard text pricing. Cache storage charges are excluded. " +
      "Batch API discount is 50%.",
  },
  {
    provider: "Google Gemini",
    model: "Gemini 3.1 Flash-Lite",
    tier: "Small",
    inputPrice: 0.25,
    outputPrice: 1.5,
    cachedInputPrice: 0.025,
    batchDiscountPercent: 50,
    source: GEMINI_SOURCE,
    note:
      "Standard text pricing. Cache storage charges are excluded. " +
      "Batch API discount is 50%.",
  },

  // MISTRAL

  {
    provider: "Mistral",
    model: "Mistral Large 4",
    tier: "Flagship",
    inputPrice: 0.7,
    outputPrice: 2.1,
    cachedInputPrice: 0.07,
    source: MISTRAL_SOURCE,
    note:
      "Standard API pricing. Cached-input pricing is listed by Mistral. " +
      "No batch discount is assumed.",
  },
  {
    provider: "Mistral",
    model: "Mistral Small 4",
    tier: "Mid-tier",
    inputPrice: 0.15,
    outputPrice: 0.6,
    source: MISTRAL_SOURCE,
    note:
      "Standard API pricing. No cached-input discount or batch discount " +
      "is assumed because the pricing table does not list one.",
  },
  {
    provider: "Mistral",
    model: "Ministral 3 3B",
    tier: "Small",
    inputPrice: 0.1,
    outputPrice: 0.1,
    cachedInputPrice: 0.01,
    source: MISTRAL_SOURCE,
    note:
      "Standard API pricing. Cached-input pricing is listed by Mistral. " +
      "No batch discount is assumed.",
  },

  // DEEPSEEK
  // Off-peak prices are used for this estimate.

  {
    provider: "DeepSeek",
    model: "deepseek-v4-pro",
    tier: "Flagship",
    inputPrice: 0.66,
    outputPrice: 1.98,
    cachedInputPrice: 0.022,
    source: DEEPSEEK_SOURCE,
    note:
      "DeepSeek V4.1 Pro. Off-peak rates. " +
      "Peak input is $1.32, output is $3.96, " +
      "and cached input is $0.044 per million tokens. " +
      "No batch discount is assumed.",
  },
  {
    provider: "DeepSeek",
    model: "deepseek-flash",
    tier: "Small",
    inputPrice: 0.15,
    outputPrice: 0.6,
    cachedInputPrice: 0.003,
    source: DEEPSEEK_SOURCE,
    note:
      "DeepSeek V4.1 Flash. Off-peak rates. " +
      "Peak input is $0.30, output is $1.20, " +
      "and cached input is $0.006 per million tokens. " +
      "No batch discount is assumed.",
  },

  // GROQ
  // OpenAI GPT-OSS models hosted on Groq.

  {
    provider: "Groq",
    model: "openai/gpt-oss-120b",
    tier: "Flagship",
    inputPrice: 0.33,
    outputPrice: 0.71,
    cachedInputPrice: 0.17,
    source: GROQ_SOURCE,
    note:
      "OpenAI GPT-OSS 120B hosted on Groq. " +
      "No batch discount is assumed.",
  },
  {
    provider: "Groq",
    model: "openai/gpt-oss-20b",
    tier: "Small",
    inputPrice: 0.17,
    outputPrice: 0.36,
    cachedInputPrice: 0.09,
    source: GROQ_SOURCE,
    note:
      "OpenAI GPT-OSS 20B hosted on Groq. " +
      "No batch discount is assumed.",
  },
];

// BASIC COST CALCULATION

export function calculateCost(
  inputTokens: number,
  outputTokens: number,
  pricing: ModelPricing
): CostResult {
  if (
    !Number.isFinite(inputTokens) ||
    !Number.isFinite(outputTokens) ||
    inputTokens < 0 ||
    outputTokens < 0
  ) {
    throw new Error(
      "Token counts must be valid non-negative numbers."
    );
  }

  const inputCost =
    (inputTokens / 1_000_000) * pricing.inputPrice;

  const outputCost =
    (outputTokens / 1_000_000) * pricing.outputPrice;

  return {
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost,
  };
}

// OPTIMIZED COST CALCULATION

// Batch traffic and cached traffic are treated as separate groups.
// Batch is applied first. Caching is applied to normal input traffic.
// This avoids double-counting discounts on the same tokens.
//
// Limitations:
// - Cache creation and storage charges are excluded.
// - Provider-specific eligibility rules are not simulated.
// - DeepSeek uses off-peak prices.
// - Context-length pricing differences are not calculated.
// - Batch processing requires asynchronous workloads.
//
// Results are estimates, not guaranteed provider invoices.

export function calculateOptimizedCost(
  inputTokens: number,
  outputTokens: number,
  pricing: ModelPricing,
  cachedSharePercent: number,
  batchSharePercent: number
): OptimizedCostResult {
  if (
    !Number.isFinite(inputTokens) ||
    !Number.isFinite(outputTokens) ||
    inputTokens < 0 ||
    outputTokens < 0
  ) {
    throw new Error(
      "Token counts must be valid non-negative numbers."
    );
  }

  if (
    !Number.isFinite(cachedSharePercent) ||
    !Number.isFinite(batchSharePercent) ||
    cachedSharePercent < 0 ||
    cachedSharePercent > 100 ||
    batchSharePercent < 0 ||
    batchSharePercent > 100
  ) {
    throw new Error(
      "Optimization shares must be between 0 and 100."
    );
  }

  const baseline = calculateCost(
    inputTokens,
    outputTokens,
    pricing
  );

  const batchDiscount =
    (pricing.batchDiscountPercent ?? 0) / 100;

  const batchShare = pricing.batchDiscountPercent
    ? batchSharePercent / 100
    : 0;

  const batchInputTokens =
    inputTokens * batchShare;

  const normalInputTokens =
    inputTokens - batchInputTokens;

  const batchOutputTokens =
    outputTokens * batchShare;

  const normalOutputTokens =
    outputTokens - batchOutputTokens;

  const cachedTokens =
    normalInputTokens * (cachedSharePercent / 100);

  const uncachedTokens =
    normalInputTokens - cachedTokens;

  const cachedPrice =
    pricing.cachedInputPrice ?? pricing.inputPrice;

  const normalInputCost =
    (uncachedTokens / 1_000_000) *
    pricing.inputPrice;

  const cachedInputCost =
    (cachedTokens / 1_000_000) *
    cachedPrice;

  const batchInputCost =
    (batchInputTokens / 1_000_000) *
    pricing.inputPrice *
    (1 - batchDiscount);

  const normalOutputCost =
    (normalOutputTokens / 1_000_000) *
    pricing.outputPrice;

  const batchOutputCost =
    (batchOutputTokens / 1_000_000) *
    pricing.outputPrice *
    (1 - batchDiscount);

  const inputCost =
    normalInputCost +
    cachedInputCost +
    batchInputCost;

  const outputCost =
    normalOutputCost +
    batchOutputCost;

  const optimizedCost =
    inputCost + outputCost;

  const cachingSavings =
    (cachedTokens / 1_000_000) *
    (pricing.inputPrice - cachedPrice);

  const batchSavings =
    (
      (batchInputTokens / 1_000_000) *
        pricing.inputPrice +
      (batchOutputTokens / 1_000_000) *
        pricing.outputPrice
    ) * batchDiscount;

  return {
    baselineCost: baseline.totalCost,
    optimizedCost,
    cachingSavings,
    batchSavings,
    totalSavings:
      baseline.totalCost - optimizedCost,
    inputCost,
    outputCost,
  };
}

// FIND MODEL PRICING

export function findModelPricing(
  provider: string,
  model: string
): ModelPricing | undefined {
  return modelPricing.find(
    (item) =>
      item.provider.toLowerCase() ===
        provider.trim().toLowerCase() &&
      item.model.toLowerCase() ===
        model.trim().toLowerCase()
  );
}
