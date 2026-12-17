
import { describe, expect, test } from "vitest";
import { isValidWorkloadIntake } from "../lib/workload-validation";

describe("LLM workload output validation tests", () => {
  test("accepts a valid AI-generated workload", () => {
    const validWorkload = {
      provider: "OpenAI",
      model: "GPT-4o",
      requests: 100000,
      inputTokens: 1000,
      outputTokens: 500,
      task: "General chat",
      quality: "Balanced",
      cachedShare: 30,
      batchShare: 20,
    };

    expect(isValidWorkloadIntake(validWorkload)).toBe(true);
  });

  test("rejects invalid AI-generated workload data", () => {
    const invalidWorkload = {
      provider: "Unknown Provider",
      model: "",
      requests: -100,
      inputTokens: -100,
      outputTokens: 500,
      task: "Invalid Task",
      quality: "Balanced",
      cachedShare: 150,
      batchShare: 20,
    };

    expect(isValidWorkloadIntake(invalidWorkload)).toBe(false);
  });

  test("accepts Groq as a supported provider", () => {
    const groqWorkload = {
      provider: "Groq",
      model: "openai/gpt-oss-120b",
      requests: 100000,
      inputTokens: 1000,
      outputTokens: 500,
      task: "General chat",
      quality: "Balanced",
      cachedShare: 0,
      batchShare: 0,
    };

    expect(isValidWorkloadIntake(groqWorkload)).toBe(true);
  });
});
