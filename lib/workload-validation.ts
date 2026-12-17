
export type WorkloadIntake = {
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: string;
  cachedShare: number;
  batchShare: number;
};

const allowedProviders = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Groq",
];

const allowedTasks = [
  "General chat",
  "Customer support",
  "Code generation",
  "Summarization",
  "Data extraction",
  "Content generation",
];

const allowedQualities = [
  "Lowest cost",
  "Balanced",
  "Highest quality",
];

export function isValidWorkloadIntake(
  value: unknown
): value is WorkloadIntake {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    return false;
  }

  const data = value as Record<string, unknown>;

  if (
    typeof data.provider !== "string" ||
    !allowedProviders.includes(data.provider)
  ) {
    return false;
  }

  if (
    typeof data.model !== "string" ||
    data.model.trim() === ""
  ) {
    return false;
  }

  if (
    typeof data.requests !== "number" ||
    !Number.isFinite(data.requests) ||
    data.requests <= 0
  ) {
    return false;
  }

  if (
    typeof data.inputTokens !== "number" ||
    !Number.isFinite(data.inputTokens) ||
    data.inputTokens < 0
  ) {
    return false;
  }

  if (
    typeof data.outputTokens !== "number" ||
    !Number.isFinite(data.outputTokens) ||
    data.outputTokens < 0
  ) {
    return false;
  }

  if (
    typeof data.task !== "string" ||
    !allowedTasks.includes(data.task)
  ) {
    return false;
  }

  if (
    typeof data.quality !== "string" ||
    !allowedQualities.includes(data.quality)
  ) {
    return false;
  }

  if (
    typeof data.cachedShare !== "number" ||
    !Number.isFinite(data.cachedShare) ||
    data.cachedShare < 0 ||
    data.cachedShare > 100
  ) {
    return false;
  }

  if (
    typeof data.batchShare !== "number" ||
    !Number.isFinite(data.batchShare) ||
    data.batchShare < 0 ||
    data.batchShare > 100
  ) {
    return false;
  }

  return true;
}
