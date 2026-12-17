# Meterline — Product Metrics

## 1. Purpose

Meterline needs measurable product metrics to understand whether users can successfully analyze their LLM workloads and find its cost reports useful.

The metrics below are proposed for the initial product. They are not actual measured results. Analytics instrumentation has not yet been completed.

## 2. Primary Product Metric

**Completed Workload Analyses**

The number of workload analyses successfully completed by users.

This metric indicates whether visitors are reaching the product's main value: understanding their estimated AI API costs.

## 3. Acquisition Metrics

- Website visitors: Number of unique visitors.
- Landing-page conversion: Percentage of visitors who start a workload analysis.
- Traffic source: Where visitors discover Meterline.
- Referral traffic: Visitors arriving through shared links.

## 4. Activation Metrics

- Workload form starts.
- Manual workload submissions.
- AI-assisted parsing attempts.
- Successful AI parsing responses.
- Successful report generations.
- Time taken to complete an analysis.

## 5. Engagement Metrics

- Reports viewed.
- Alternative models compared.
- Optimization recommendations viewed.
- Reports shared.
- Returning users.
- Repeat workload analyses.

## 6. Reliability Metrics

- API request success rate.
- API error rate.
- AI parsing failure rate.
- Report-generation failure rate.
- Average API response time.

These metrics can help identify technical problems and areas where the user experience needs improvement.

## 7. Business Metrics

If Meterline introduces paid plans, it should track:

- Free-to-paid conversion rate.
- Monthly recurring revenue.
- Customer acquisition cost.
- Customer retention.
- Subscription cancellation rate.
- Revenue per customer.

These metrics require real customer and payment data.

## 8. Suggested Event Tracking

Potential analytics events include:

| Event | Meaning |
|---|---|
| `workload_started` | User opens the workload analysis flow |
| `ai_parse_requested` | User requests AI workload parsing |
| `ai_parse_succeeded` | AI parsing succeeds |
| `ai_parse_failed` | AI parsing fails |
| `workload_submitted` | User submits workload details |
| `report_generated` | Cost report is generated |
| `model_compared` | User compares an alternative model |
| `report_shared` | User shares a report |

## 9. Privacy Considerations

Analytics should avoid collecting unnecessary personal information.

Public reports should not expose private email addresses or company information. Any analytics implementation should follow applicable privacy requirements and clearly communicate relevant data collection.

## 10. Next Steps

1. Select an analytics solution.
2. Implement the proposed events.
3. Verify that events are recorded correctly.
4. Establish a baseline from real usage.
5. Review metrics regularly.
6. Improve the product based on observed user behavior.

## 11. Current Status

The metrics framework is documented, but the events and dashboards listed above are proposed. They should not be treated as implemented or measured until instrumentation is added and verified.
