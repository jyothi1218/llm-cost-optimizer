# Meterline — Pricing Sources

## Purpose

Meterline uses model pricing information to estimate LLM API costs and compare potential optimization opportunities.

Pricing information is maintained in `lib/pricing.ts`.

The following official provider documentation pages are the intended primary references for pricing verification.

## Official Provider Sources

| Provider | Official pricing documentation |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | https://console.groq.com/docs/models |

## Pricing Methodology

The application estimates token costs using the following formula:

Token cost = (Token count / 1,000,000) × Price per million tokens.

Input and output token costs are calculated separately.

The monthly baseline cost is calculated from the configured input and output token prices.

## Optimization Pricing Assumptions

### Prompt caching

Prompt caching estimates are applied only to the configured repeated-prefix share of eligible input traffic.

Actual savings depend on:
- Provider cache eligibility.
- Cache hit rates.
- Cache retention rules.
- Cache read and write charges.
- Model-specific pricing.

### Batch processing

Batch processing estimates are applied only to the configured batch-eligible share of traffic.

Actual savings depend on:
- Provider batch API availability.
- Model eligibility.
- Provider discount rules.
- Processing requirements and latency tolerance.

### Combined optimization

The combined estimate treats caching and batch-eligible traffic as separate groups to avoid counting the same traffic twice.

## Pricing Verification Status

The official links above are reference sources. The model-by-model prices in the application's `lib/pricing.ts` catalogue still require a complete verification against those sources.

Before public submission:
1. Verify every model name.
2. Verify input token prices.
3. Verify output token prices.
4. Verify cached-input prices where applicable.
5. Verify batch discounts where applicable.
6. Record the date each price was checked.
7. Remove or clearly mark unsupported or unverified pricing entries.

## Important Disclaimer

Provider prices may change over time. The application provides estimates, not guaranteed billing amounts.

Actual API costs may vary due to provider-specific billing rules, additional charges, caching behavior, batch eligibility, and usage patterns.

Always consult the official provider pricing documentation before making purchasing or migration decisions.