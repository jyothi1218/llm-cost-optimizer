
import { describe, expect, test } from "vitest";
import {
  calculateCost,
  calculateOptimizedCost,
  findModelPricing,
} from "../lib/pricing";

describe("Cost engine tests", () => {
  test("calculates input and output costs correctly", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o");
    expect(pricing).toBeDefined();

    const result = calculateCost(
      1_000_000,
      1_000_000,
      pricing!
    );

    expect(result.inputCost).toBe(4.25);
    expect(result.outputCost).toBe(17);
    expect(result.totalCost).toBe(21.25);
  });

  test("returns zero cost when input and output tokens are zero", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o");
    expect(pricing).toBeDefined();

    const result = calculateCost(0, 0, pricing!);

    expect(result.inputCost).toBe(0);
    expect(result.outputCost).toBe(0);
    expect(result.totalCost).toBe(0);
  });

  test("calculates cost when only input tokens are present", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o");
    expect(pricing).toBeDefined();

    const result = calculateCost(
      2_000_000,
      0,
      pricing!
    );

    expect(result.inputCost).toBe(8.5);
    expect(result.outputCost).toBe(0);
    expect(result.totalCost).toBe(8.5);
  });

  test("calculates cost when only output tokens are present", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o");
    expect(pricing).toBeDefined();

    const result = calculateCost(
      0,
      2_000_000,
      pricing!
    );

    expect(result.inputCost).toBe(0);
    expect(result.outputCost).toBe(34);
    expect(result.totalCost).toBe(34);
  });

  test("calculates cost correctly for a smaller workload", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o");
    expect(pricing).toBeDefined();

    const result = calculateCost(
      100_000,
      50_000,
      pricing!
    );

    expect(result.inputCost).toBeCloseTo(0.425);
    expect(result.outputCost).toBeCloseTo(0.85);
    expect(result.totalCost).toBeCloseTo(1.275);
  });
});

describe("Optimization engine tests", () => {
  test("does not change cost when caching and batch shares are zero", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o");
    expect(pricing).toBeDefined();

    const result = calculateOptimizedCost(
      1_000_000,
      1_000_000,
      pricing!,
      0,
      0
    );

    expect(result.optimizedCost).toBeCloseTo(
      result.baselineCost
    );
    expect(result.totalSavings).toBeCloseTo(0);
  });

  test("calculates savings from prompt caching correctly", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o");
    expect(pricing).toBeDefined();

    const result = calculateOptimizedCost(
      1_000_000,
      0,
      pricing!,
      50,
      0
    );

    expect(result.baselineCost).toBeCloseTo(4.25);
    expect(result.cachingSavings).toBeCloseTo(1.0625);
    expect(result.optimizedCost).toBeCloseTo(3.1875);
  });

  test("calculates savings from batch processing correctly", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o");
    expect(pricing).toBeDefined();

    const result = calculateOptimizedCost(
      1_000_000,
      1_000_000,
      pricing!,
      0,
      100
    );

    expect(result.baselineCost).toBeCloseTo(21.25);
    expect(result.batchSavings).toBeCloseTo(10.625);
    expect(result.optimizedCost).toBeCloseTo(10.625);
  });
});
