# Meterline — System Architecture

## 1. Overview

Meterline is a Next.js application that estimates LLM API costs and identifies potential optimization opportunities.

The application uses a client-server architecture:
- The frontend collects workload information and displays cost reports.
- API routes validate workload data and optionally parse natural-language descriptions.
- Pricing and cost calculations are handled by deterministic TypeScript functions.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js App Router |
| UI | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js Route Handlers |
| Validation | Custom TypeScript validation |
| Testing | Vitest |
| AI integration | OpenAI Chat Completions API |

## 3. Application Structure

```text
app/
├── api/
│   ├── parse-workload/
│   │   └── route.ts
│   └── workload/
│       └── route.ts
├── results/
│   └── page.tsx
├── workload/
│   └── page.tsx
└── page.tsx

lib/
├── pricing.ts
└── workload-validation.ts

tests/
├── llm-validation.test.ts
└── pricing.test.ts
```

## 4. Main Application Flow

### Step 1: Landing page

The user visits the landing page and navigates to workload analysis.

### Step 2: Workload collection

The workload page collects:
- AI provider and model.
- Monthly request count.
- Average input and output tokens.
- Main task type.
- Required response quality.
- Repeated-prefix share.
- Batch-eligible share.

### Step 3: Optional AI parsing

The user can describe their workload in plain English.

The frontend sends the description to `/api/parse-workload`.

The backend:
1. Checks the description.
2. Checks whether an OpenAI API key is configured.
3. Sends a request to the OpenAI API when configured.
4. Parses the structured JSON response.
5. Validates the returned values.
6. Returns the workload or a manual-entry fallback.

The API key is accessed on the server, not directly in browser code.

### Step 4: Workload validation

The frontend submits structured workload information to `/api/workload`.

The API validates the values using `isValidWorkloadIntake` from `lib/workload-validation.ts`.

Invalid workloads are rejected.

### Step 5: Cost calculation

The pricing module in `lib/pricing.ts` provides:
- Model pricing information.
- Current cost calculations.
- Optimized cost calculations.
- Model lookup functionality.

Calculations are deterministic and do not depend on AI-generated cost estimates.

### Step 6: Results presentation

The results page displays:
- Current estimated monthly spending.
- Input and output token costs.
- Potential caching savings.
- Potential batch-processing savings.
- Combined optimization estimates.
- Estimated annual savings.
- Alternative model recommendations.

## 5. Cost Calculation Design

The cost engine calculates input and output token costs separately.

The general formula is:

`Token cost = (Token count / 1,000,000) × Price per million tokens`

Optimization scenarios are calculated separately:
- Baseline: current model pricing without optimization.
- Caching only: estimated reduction for repeated-prefix traffic.
- Batch only: estimated discount for eligible asynchronous traffic.
- Combined: caching and batch processing applied to separate traffic groups to avoid double counting.

These calculations are estimates and depend on provider-specific pricing and eligibility.

## 6. Validation and Reliability

Workload validation checks:
- Allowed provider names.
- Non-empty model names.
- Positive request counts.
- Non-negative token counts.
- Allowed task types.
- Allowed quality preferences.
- Percentage values between 0 and 100.

AI-generated data is validated before it is accepted.

Manual workload entry remains available when AI parsing is unavailable.

## 7. Testing

Vitest is used for automated tests.

Current test files:
- `tests/pricing.test.ts`
- `tests/llm-validation.test.ts`

The latest verified test run passed 11 tests.

## 8. Current Limitations and Future Work

The following features remain to be implemented or verified:

- API rate limiting.
- Daily AI API spending limits.
- Lead capture and transactional email.
- Public shareable report URLs.
- Dynamic social sharing metadata.
- Production-grade security controls.
- Verified pricing data and benchmark-supported model tiers.
- Deployment and monitoring.

The current implementation is a development-stage prototype and should not be considered production-ready until these items are addressed.

## 9. Design Principles

1. Keep cost calculations deterministic.
2. Validate all externally supplied workload data.
3. Keep API secrets on the server.
4. Provide a manual fallback for optional AI features.
5. Explain assumptions behind cost estimates.
6. Avoid presenting estimated savings as guaranteed results.