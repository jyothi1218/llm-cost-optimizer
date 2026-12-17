
# Test Documentation

## Overview

The Meterline LLM Cost Optimizer uses Vitest for automated testing.

The tests verify the accuracy of the cost calculation engine, optimization calculations, and validation of AI-generated workload data.

## Testing Framework

- Framework: Vitest
- Language: TypeScript
- Command: `npm test`

## Test Files

### 1. tests/pricing.test.ts

This file contains 8 tests.

Cost engine tests:

1. Calculates input and output costs correctly.
2. Returns zero cost when input and output tokens are zero.
3. Calculates cost when only input tokens are present.
4. Calculates cost when only output tokens are present.
5. Calculates cost correctly for a smaller workload.

Optimization engine tests:

6. Confirms that cost does not change when caching and batch shares are zero.
7. Checks prompt caching savings.
8. Checks batch processing savings.

### 2. tests/llm-validation.test.ts

This file contains 3 tests.

1. Accepts a valid AI-generated workload.
2. Rejects invalid AI-generated workload data.
3. Accepts Groq as a supported provider.

## Validation Module

The workload validation logic is implemented in:

`lib/workload-validation.ts`

It checks:

- Supported providers
- Non-empty model names
- Valid monthly request counts
- Non-negative input and output tokens
- Supported task types
- Supported quality requirements
- Caching percentages between 0 and 100
- Batch percentages between 0 and 100

## Running Tests

Run the following command from the project directory:

```bash
npm test
```

Vitest executes all test files and reports passed and failed tests.

## Latest Test Results

- Test files: 2 passed
- Total tests: 11 passed
- Cost and optimization tests: 8
- LLM validation tests: 3
- Failed tests: 0

## Limitations

These tests verify deterministic calculations and workload data validation.

They do not yet verify:

- Live API pricing updates
- Actual AI provider responses
- Real API integration
- End-to-end browser workflows
