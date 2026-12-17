# Meterline — LLM Cost Optimizer

Meterline is a web application that helps teams estimate their Large Language Model (LLM) API spending and explore potential cost optimization opportunities.

Users can describe their AI workload, enter usage details manually, estimate current spending, and compare alternative models.

## Features

### 1. Workload analysis
- Select an AI provider and model.
- Enter monthly request volume.
- Enter average input and output tokens per request.
- Select a task type and response quality preference.
- Specify repeated-prefix and batch-eligible traffic shares.

### 2. AI workload assistant
- Describe AI usage in plain English.
- Send the description to a server-side parsing endpoint.
- Validate the returned structured workload data.
- Review and edit the resulting form values.
- Fall back to manual entry when AI parsing is unavailable.

**Note:** AI parsing requires an `OPENAI_API_KEY` environment variable. Without it, the application displays a manual-entry fallback.

### 3. Cost estimation
- Estimate monthly input and output token costs.
- Estimate potential prompt-caching savings.
- Estimate potential batch-processing savings.
- Compare standalone and combined optimization scenarios.
- Display estimated annual savings.

### 4. Model comparison
- Display alternative model recommendations.
- Compare estimated monthly costs.
- Show estimated savings compared with the selected model.
- Link to provider pricing documentation.

Recommendations are based on the current pricing catalogue and configured model tiers. They should be validated against real workload quality requirements before switching models.

## Technology Stack

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Node.js
- Vitest
- OpenAI API for optional workload parsing

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

### Environment configuration

AI workload parsing requires an OpenAI API key.

Create a `.env.local` file in the project root:

```env
OPENAI_API_KEY=your_openai_api_key
```

Keep this key private. Never commit `.env.local` or expose the key in client-side code.

The application can still be used through manual workload entry without an API key.

### Run the development server

```bash
npm run dev
```

Open:

http://localhost:3000

## Application Routes

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/workload` | Workload input and AI assistant |
| `/results` | Cost analysis and model recommendations |
| `/api/workload` | Workload validation endpoint |
| `/api/parse-workload` | AI workload parsing endpoint |

## Testing

Run the automated tests:

```bash
npm test
```

Build the application for production:

```bash
npm run build
```

The current automated test suite includes:
- 8 pricing and cost calculation tests.
- 3 workload validation tests.

Latest verified result during development: **11 tests passed**, and the production build completed successfully.

## Pricing and Calculation Notes

Pricing information is maintained in `lib/pricing.ts`.

The application uses configured provider pricing and optimization assumptions to estimate costs. Actual API bills may differ because of:
- Provider pricing changes.
- Cache hit rates and cache-write charges.
- Batch API eligibility and discounts.
- Model-specific usage rules.
- Additional API charges or service fees.

All displayed savings are estimates, not guaranteed reductions.

## Current Limitations

The current implementation is a development-stage project.

The following assignment requirements still need implementation or verification:

- Production-grade API rate limiting and usage limits.
- Daily AI API spending cap.
- Lead capture and transactional email.
- Unique public shareable reports.
- Dynamic Open Graph and Twitter metadata.
- Comprehensive verification of official model pricing and quality tiers.
- Deployment and public GitHub repository setup.
- Remaining project documentation and customer research.

Do not use the current AI parsing endpoint as a public production service until appropriate rate limiting, spending controls, and security protections have been implemented.

## Project Structure

```text
llm-cost-optimizer/
├── app/
│   ├── api/
│   │   ├── parse-workload/
│   │   │   └── route.ts
│   │   └── workload/
│   │       └── route.ts
│   ├── results/
│   │   └── page.tsx
│   ├── workload/
│   │   └── page.tsx
│   └── page.tsx
├── lib/
│   ├── pricing.ts
│   └── workload-validation.ts
├── tests/
│   ├── llm-validation.test.ts
│   └── pricing.test.ts
├── .github/
│   └── workflows