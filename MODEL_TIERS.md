# Meterline — Model Tier Classification

## 1. Purpose

Meterline groups language models into broad tiers to help users compare estimated costs and consider alternatives.

These tiers are catalogue classifications, not guarantees of model quality.

## 2. Tier Definitions

### Flagship

Models intended for demanding tasks that may require advanced reasoning, complex coding, or high-quality responses.

Typical use cases:
- Complex reasoning.
- Advanced code generation.
- Difficult analysis.
- High-quality content generation.

### Mid-tier

Models intended to balance response quality, speed, and cost.

Typical use cases:
- General chat.
- Customer support.
- Summarization.
- Everyday code assistance.
- Content generation.

### Small

Models intended for cost-sensitive workloads and simpler tasks.

Typical use cases:
- Classification.
- Basic data extraction.
- Simple summarization.
- Short customer support responses.
- High-volume routine tasks.

## 3. Recommendation Method

The application uses the configured model tier and pricing catalogue to display alternative models.

Recommendations consider:
- Selected task type.
- Required response quality.
- Estimated monthly workload.
- Configured model pricing.

The current recommendations are preliminary and should be validated using representative workload tests before production use.

## 4. Quality Validation

A lower-priced model is not automatically a suitable replacement.

Before switching models, users should evaluate:
- Accuracy.
- Response quality.
- Reasoning performance.
- Latency.
- Reliability.
- Task-specific performance.
- Total API cost.

Where possible, use public provider benchmarks and independent evaluations relevant to the intended task.

## 5. Current Limitations

The tier labels in the current pricing catalogue are configured classifications.

They are not the result of a completed independent benchmark evaluation.

The application does not currently perform automated model benchmarking.

## 6. Future Improvements

- Add documented benchmark references for each model.
- Introduce task-specific quality evaluations.
- Test recommendations against real workload examples.
- Add latency and reliability comparisons.
- Update classifications when new evidence becomes available.

## 7. Disclaimer

Model tiers are broad guidance only. Users should test alternatives against their own requirements before changing production workloads.