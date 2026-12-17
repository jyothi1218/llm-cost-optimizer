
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

const OPENAI =
  "https://developers.openai.com/api/docs/pricing";
const ANTHROPIC =
  "https://platform.claude.com/docs/en/about-claude/pricing";
const GEMINI =
  "https://ai.google.dev/gemini-api/docs/pricing";
const MISTRAL =
  "https://docs.mistral.ai/inference/pricing";
const DEEPSEEK =
  "https://api-docs.deepseek.com/quick_start/pricing/";
const GROQ =
  "https://console.groq.com/docs/models";

// USD per million tokens.
// Provider prices and model availability can change.
// Check official sources before using estimates commercially.

export const modelPricing: ModelPricing[] = [
  // OPENAI
  {
    provider: "OpenAI",
    model: "GPT-4o",
    tier: "Mid-tier",
    inputPrice: 2.5,
    outputPrice: 10,
    cachedInputPrice: 1.25,
    batchDiscountPercent: 50,
    source: OPENAI,
    note: "Deprecated model. Retained for compatibility with existing workloads.",
  },
  {
    provider: "OpenAI",
    model: "GPT-4.1",
    tier: "Flagship",
    inputPrice: 3.5,
    outputPrice: 14,
    cachedInputPrice: 0.875,
    batchDiscountPercent: 50,
    source: OPENAI,
    note: "Deprecated model. Verify availability before deployment.",
  },
  {
    provider: "OpenAI",
    model: "GPT-4.1 mini",
    tier: "Small",
    inputPrice: 0.7,
    outputPrice: 2.8,
    cachedInputPrice: 0.175,
    batchDiscountPercent: 50,
    source: OPENAI,
    note: "Deprecated model. Verify availability before deployment.",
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
    source: ANTHROPIC,
    note: "Cache write charges are excluded from this estimate.",
  },
  {
    provider: "Anthropic",
    model: "Claude Sonnet 5.5",
    tier: "Mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    batchDiscountPercent: 50,
    source: ANTHROPIC,
    note: "Cache write charges are excluded from this estimate.",
  },

  // GOOGLE GEMINI
  {
    provider: "Google Gemini",
    model: "Gemini 4 Carbon",
    tier: "Flagship",
    inputPrice: 4,
    outputPrice: 20,
    cachedInputPrice: 0.2,
    batchDiscountPercent: 50,
    source: GEMINI,
    note: "Standard paid-tier pricing. Includes thinking tokens in output pricing.",
  },
  {
    provider: "Google Gemini",
    model: "Gemini 4 Neon",
    tier: "Mid-tier",
    inputPrice: 3,
    outputPrice: 15,
    cachedInputPrice: 0.15,
    batchDiscountPercent: 50,
    source: GEMINI,
    note: "Standard paid-tier pricing. Includes thinking tokens in output pricing.",
  },
  {
    provider: "Google Gemini",
    model: "Gemini 3.5 Flash-Lite",
    tier: "Small",
    inputPrice: 0.3,
    outputPrice: 2.5,
    cachedInputPrice: 0.03,
    batchDiscountPercent: 50,
    source: GEMINI,
    note: "Standard paid-tier pricing. Context cache storage charges are excluded.",
  },

  // MISTRAL
  {
    provider: "Mistral",
    model: "Mistral Large 4",
    tier: "Flagship",
    inputPrice: 0.7,
    outputPrice: 2.1,
    cachedInputPrice: 0.07,
    source: MISTRAL,
  },
  {
    provider: "Mistral",
    model: "Mistral Small 4",
    tier: "Mid-tier",
    inputPrice: 0.15,
    outputPrice: 0.6,
    source: MISTRAL,
  },
  {
    provider: "Mistral",
    model: "Ministral 3 3B",
    tier: "Small",
    inputPrice: 0.1,
    outputPrice: 0.1,
    cachedInputPrice: 0.01,
    source: MISTRAL,
  },

  // DEEPSEEK
  {
    provider: "DeepSeek",
    model: "deepseek-v4-pro",
    tier: "Flagship",
    inputPrice: 0.66,
    outputPrice: 1.98,
    cachedInputPrice: 0.022,
    source: DEEPSEEK,
    note: "Off-peak pricing estimate. Peak-hour rates differ.",
  },
  {
    provider: "DeepSeek",
    model: "deepseek-flash",
    tier: "Small",
    inputPrice: 0.15,
    outputPrice: 0.6,
    cachedInputPrice: 0.003,
    source: DEEPSEEK,
    note: "Off-peak pricing estimate. Peak-hour rates differ.",
  },

  // GROQ
  {
    provider: "Groq",
    model: "openai/gpt-oss-120b",
    tier: "Flagship",
    inputPrice: 0.33,
    outputPrice: 0.71,
    cachedInputPrice: 0.17,
    source: GROQ,
  },
  {
    provider: "Groq",
    model: "openai/gpt-oss-20b",
    tier: "Small",
    inputPrice: 0.17,
    outputPrice: 0.36,
    cachedInputPrice: 0.09,
    source: GROQ,
  },
];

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
    throw new Error("Token counts must be finite and non-negative.");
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
    throw new Error("Token counts must be finite and non-negative.");
  }

  if (
    !Number.isFinite(cachedSharePercent) ||
    !Number.isFinite(batchSharePercent) ||
    cachedSharePercent < 0 ||
    cachedSharePercent > 100 ||
    batchSharePercent < 0 ||
    batchSharePercent > 100
  ) {
    throw new Error("Optimization percentages must be between 0 and 100.");
  }

  const baseline = calculateCost(
    inputTokens,
    outputTokens,
    pricing
  );

  const batchDiscount =
    (pricing.batchDiscountPercent ?? 0) / 100;

  const batchShare =
    batchDiscount > 0 ? batchSharePercent / 100 : 0;

  const batchInputTokens = inputTokens * batchShare;
  const batchOutputTokens = outputTokens * batchShare;

  const normalInputTokens = inputTokens - batchInputTokens;
  const normalOutputTokens = outputTokens - batchOutputTokens;

  const cachedInputTokens =
    normalInputTokens * (cachedSharePercent / 100);

  const uncachedInputTokens =
    normalInputTokens - cachedInputTokens;

  const cachedPrice =
    pricing.cachedInputPrice ?? pricing.inputPrice;

  const normalInputCost =
    (uncachedInputTokens / 1_000_000) * pricing.inputPrice +
    (cachedInputTokens / 1_000_000) * cachedPrice;

  const batchInputCost =
    (batchInputTokens / 1_000_000) *
    pricing.inputPrice *
    (1 - batchDiscount);

  const normalOutputCost =
    (normalOutputTokens / 1_000_000) * pricing.outputPrice;

  const batchOutputCost =
    (batchOutputTokens / 1_000_000) *
    pricing.outputPrice *
    (1 - batchDiscount);

  const optimizedInputCost =
    normalInputCost + batchInputCost;

  const optimizedOutputCost =
    normalOutputCost + batchOutputCost;

  const optimizedCost =
    optimizedInputCost + optimizedOutputCost;

  const cachingSavings =
    (cachedInputTokens / 1_000_000) *
    (pricing.inputPrice - cachedPrice);

  const batchSavings =
    (
      (batchInputTokens * pricing.inputPrice) +
      (batchOutputTokens * pricing.outputPrice)
    ) /
    1_000_000 *
    batchDiscount;

  return {
    baselineCost: baseline.totalCost,
    optimizedCost,
    cachingSavings,
    batchSavings,
    totalSavings: baseline.totalCost - optimizedCost,
    inputCost: optimizedInputCost,
    outputCost: optimizedOutputCost,
  };
}

export function findModelPricing(
  provider: string,
  model: string
): ModelPricing | undefined {
  return modelPricing.find(
    (item) =>
      item.provider.trim().toLowerCase() ===
        provider.trim().toLowerCase() &&
      item.model.trim().toLowerCase() ===
        model.trim().toLowerCase()
  );
}
