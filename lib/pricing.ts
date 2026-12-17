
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

// Prices are USD per 1 million tokens.
// These are estimates based on the linked public pricing pages.
// Check provider pricing before making purchasing decisions.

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

export const modelPricing: ModelPricing[] = [
  // OPENAI

  {
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    tier: "Flagship",
    inputPrice: 8,
    outputPrice: 40,
    cachedInputPrice: 0.4,
    source: OPENAI_SOURCE,
    note: "Verify exact model availability and pricing before use.",
  },
  {
    provider: "OpenAI",
    model: "gpt-6.2-sol",
    tier: "Mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    source: OPENAI_SOURCE,
    note: "Verify exact model availability and pricing before use.",
  },
  {
    provider: "OpenAI",
    model: "gpt-6-luna",
    tier: "Small",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cachedInputPrice: 0.01,
    source: OPENAI_SOURCE,
    note: "Verify exact model availability and pricing before use.",
  },
  {
    provider: "OpenAI",
    model: "GPT-4o",
    tier: "Mid-tier",
    inputPrice: 4.25,
    outputPrice: 17,
    cachedInputPrice: 2.125,
    batchDiscountPercent: 70.5882352941,
    source: OPENAI_SOURCE,
    note: "Standard rates. Batch rates are $1.25 input and $5 output per million tokens. Cache-write charges are excluded.",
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
    note: "Verify model availability, cache rules and batch eligibility.",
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
    note: "Verify model availability, cache rules and batch eligibility.",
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
    note: "Verify model availability, cache rules and batch eligibility.",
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
    note: "Standard rates for prompts up to 200K tokens. Higher-context pricing and cache-write charges are excluded.",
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
    note: "Verify exact model availability and pricing before use.",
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
    note: "Verify exact model availability and pricing before use.",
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
    note: "Verify exact model availability and pricing before use.",
  },
  {
    provider: "Mistral",
    model: "Mistral Small 4",
    tier: "Mid-tier",
    inputPrice: 0.15,
    outputPrice: 0.6,
    source: MISTRAL_SOURCE,
    note: "No caching or batch discount assumed.",
  },
  {
    provider: "Mistral",
    model: "Ministral 3 3B",
    tier: "Small",
    inputPrice: 0.1,
    outputPrice: 0.1,
    cachedInputPrice: 0.01,
    source: MISTRAL_SOURCE,
    note: "Verify exact model availability and pricing before use.",
  },

  // DEEPSEEK
  // Off-peak rates. Peak rates may differ.

  {
    provider: "DeepSeek",
    model: "deepseek-v4-pro",
    tier: "Flagship",
    inputPrice: 0.66,
    outputPrice: 1.98,
    cachedInputPrice: 0.022,
    source: DEEPSEEK_SOURCE,
    note: "Off-peak rates. Peak input is $1.32, output is $3.96, and cached input is $0.044 per million tokens.",
  },
  {
    provider: "DeepSeek",
    model: "deepseek-flash",
    tier: "Small",
    inputPrice: 0.15,
    outputPrice: 0.6,
    cachedInputPrice: 0.003,
    source: DEEPSEEK_SOURCE,
    note: "Off-peak rates. Peak input is $0.30, output is $1.20, and cached input is $0.006 per million tokens.",
  },

  // OPEN-WEIGHT MODELS HOSTED ON GROQ
  // These are GPT-OSS models, not Llama models.

  {
    provider: "Groq",
    model: "openai/gpt-oss-120b",
    tier: "Flagship",
    inputPrice: 0.33,
    outputPrice: 0.71,
    cachedInputPrice: 0.17,
    source: GROQ_SOURCE,
    note: "OpenAI GPT-OSS 120B hosted on Groq. Verify current model-specific pricing.",
  },
  {
    provider: "Groq",
    model: "openai/gpt-oss-20b",
    tier: "Small",
    inputPrice: 0.17,
    outputPrice: 0.36,
    cachedInputPrice: 0.09,
    source: GROQ_SOURCE,
    note: "OpenAI GPT-OSS 20B hosted on Groq. Verify current model-specific pricing.",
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
// This prevents applying both discounts to the same input tokens.
//
// This remains an estimate. Actual provider eligibility,
// cache-write charges and provider-specific rules may differ.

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

  const batchInputTokens = inputTokens * batchShare;
  const normalInputTokens =
    inputTokens - batchInputTokens;

  const batchOutputTokens = outputTokens * batchShare;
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

  const optimizedCost = inputCost + outputCost;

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
    totalSavings: baseline.totalCost - optimizedCost,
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
