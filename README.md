# Meterline — LLM Cost Optimizer

Meterline is a web application that helps teams estimate their Large Language Model (LLM) API spending and explore potential cost optimization opportunities.

Users can describe their AI workload, enter usage details manually, estimate current spending, compare alternative models, and explore potential savings through prompt caching and batch processing.

**Live Demo:** https://llm-cost-optimizer-67u1v0jzb-jyothi1218.vercel.app/

**GitHub Repository:** https://github.com/jyothi1218/llm-cost-optimizer

## Features

### 1. Workload Analysis
- Select an AI provider and model.
- Enter monthly request volume.
- Enter average input and output tokens per request.
- Select a task type and response quality preference.
- Specify repeated-prefix and batch-eligible traffic shares.

### 2. AI Workload Assistant
- Describe AI usage in plain English.
- Send the description to a server-side parsing endpoint.
- Validate the returned structured workload data.
- Review and edit the resulting form values.
- Fall back to manual entry when AI parsing is unavailable.

**Note:** AI parsing requires an `OPENAI_API_KEY` environment variable. Without it, the application provides a manual-entry fallback.

### 3. Cost Estimation
- Estimate monthly input and output token costs.
- Estimate potential prompt-caching savings.
- Estimate potential batch-processing savings.
- Compare standalone and combined optimization scenarios.
- Display estimated annual savings.

### 4. Model Comparison
- Display alternative model recommendations.
- Compare estimated monthly costs.
- Show estimated savings compared with the selected model.
- Link to provider pricing documentation.

Recommendations are based on the configured pricing catalogue and model tiers. They should be validated against actual workload quality requirements and current provider pricing before switching models.

## Application Screenshots

### Homepage

![Meterline Homepage](screenshots/homepage.png)

### Workload Analysis

![Workload Analysis](screenshots/workload-analysis.png)

### Results Dashboard

![Results Page 1](screenshots/results-page-1.png)

![Results Page 2](screenshots/results-page-2.png)

## Technology Stack

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Node.js
- Vitest
- OpenAI API for optional