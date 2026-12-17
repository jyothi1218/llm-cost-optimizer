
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

    const result = calculateCost(1_000_000, 1_000_000, pricing!);

    expect(result.inputCost).toBe(2.5);
    expect(result.outputCost).toBe(10);
    expect(result.totalCost).toBe(12.5);
  });

  test("returns zero cost for zero tokens", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    const result = calculateCost(0, 0, pricing);

    expect(result.totalCost).toBe(0);
  });

  test("calculates input-only cost correctly", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    const result = calculateCost(2_000_000, 0, pricing);

    expect(result.inputCost).toBe(5);
    expect(result.outputCost).toBe(0);
    expect(result.totalCost).toBe(5);
  });

  test("calculates output-only cost correctly", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    const result = calculateCost(0, 2_000_000, pricing);

    expect(result.inputCost).toBe(0);
    expect(result.outputCost).toBe(20);
    expect(result.totalCost).toBe(20);
  });

  test("calculates smaller workloads correctly", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    const result = calculateCost(100_000, 50_000, pricing);

    expect(result.inputCost).toBeCloseTo(0.25);
    expect(result.outputCost).toBeCloseTo(0.5);
    expect(result.totalCost).toBeCloseTo(0.75);
  });

  test("rejects negative token counts", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    expect(() => calculateCost(-100, 100, pricing)).toThrow();
  });
});

describe("Optimization engine tests", () => {
  test("does not change cost when optimization shares are zero", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    const result = calculateOptimizedCost(
      1_000_000,
      1_000_000,
      pricing,
      0,
      0
    );

    expect(result.optimizedCost).toBeCloseTo(12.5);
    expect(result.totalSavings).toBeCloseTo(0);
  });

  test("calculates prompt caching savings correctly", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    const result = calculateOptimizedCost(
      1_000_000,
      0,
      pricing,
      50,
      0
    );

    expect(result.baselineCost).toBeCloseTo(2.5);
    expect(result.cachingSavings).toBeCloseTo(0.625);
    expect(result.optimizedCost).toBeCloseTo(1.875);
  });

  test("calculates batch processing savings correctly", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    const result = calculateOptimizedCost(
      1_000_000,
      1_000_000,
      pricing,
      0,
      100
    );

    expect(result.baselineCost).toBeCloseTo(12.5);
    expect(result.batchSavings).toBeCloseTo(6.25);
    expect(result.optimizedCost).toBeCloseTo(6.25);
  });

  test("does not double-count caching and batch savings", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    const result = calculateOptimizedCost(
      1_000_000,
      1_000_000,
      pricing,
      50,
      50
    );

    expect(result.totalSavings).toBeCloseTo(
      result.cachingSavings + result.batchSavings
    );
  });

  test("rejects optimization percentages above 100", () => {
    const pricing = findModelPricing("OpenAI", "GPT-4o")!;

    expect(() =>
      calculateOptimizedCost(1000, 1000, pricing, 120, 0)
    ).toThrow();
  });
});
