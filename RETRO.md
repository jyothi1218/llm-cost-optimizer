# Meterline — Retrospective

## 1. The hardest bug you hit, and how you found it

The hardest bug I encountered was a compilation error in `lib/pricing.ts`. After making changes to the pricing catalogue, Next.js reported an error around the `calculateCost` function, with the message “Expression expected.” This caused the workload and results pages to return server errors.

Initially, I had to distinguish whether the problem was in the cost calculation itself or in the TypeScript file structure. I checked the error location and focused on the code immediately before the reported function. I also learned that a syntax error earlier in a file can make the compiler report a problem at a later line.

Rather than making several small changes without understanding the issue, I worked through the pricing file and restored a consistent structure. I then ran the production build again to check compilation and TypeScript validation.

This experience taught me to treat build errors separately from calculation errors. Passing tests is important, but a successful production build is also necessary to confirm that the application can actually run.

## 2. A decision you reversed during the week, and what changed your mind

One important architectural decision was how much responsibility to give the AI model. At first, it was tempting to use AI for more of the workload analysis because the product is an AI cost optimizer. However, I reconsidered this approach while developing the cost engine.

An AI model can be useful for understanding natural-language descriptions, but it can produce inconsistent or incorrect numerical answers. Cost calculations need predictable and repeatable results. A small calculation error could make users lose trust in the product.

I therefore kept AI limited to workload intake. The AI assistant extracts structured workload details, while the application validates those details before using them. The actual token calculations, pricing lookups, and optimization estimates are handled by TypeScript functions.

I also retained a manual input path so users are not blocked when AI parsing is unavailable. This decision made the architecture easier to test and gave the product a more reliable fallback.

The main lesson was that using AI everywhere does not automatically make a product better. AI should be used where it adds value, while deterministic code should handle calculations that need accuracy and consistency.

## 3. How your intake prompt evolved: show one input that broke an early version and how you fixed it

The workload assistant needed to turn ordinary language into structured fields such as provider, model, monthly requests, input tokens, output tokens, task type, and quality preference.

One representative edge case for this parser is: “We handle 50,000 requests every month, usually around 1,000 input tokens and 500 output tokens per request, mainly for customer support.”

A parser that simply returns loosely formatted text is not sufficient for this application. The result needs to contain the expected fields and valid values. Missing numeric values, unsupported provider names, or invalid percentages could otherwise reach the calculation logic.

I structured the prompt to request JSON output with the expected workload fields. I also added server-side validation using `isValidWorkloadIntake`. The validator checks supported providers, task types, quality options, numeric values, and percentage ranges.

If the AI API key is missing or parsing fails, the application provides a manual-entry fallback instead of preventing the user from continuing.

I did not preserve a reliable record of a specific original prompt input that broke the first version, so I am not claiming that this example was the exact historical failure. It represents the kind of natural-language input the parser is designed to handle and validate.

## 4. How you used AI coding tools

I used ChatGPT as an AI coding assistant throughout the project. I used it to understand the assignment, plan the implementation, generate and revise code, explain errors, write tests, and prepare technical documentation.

I worked through the project step by step rather than treating the entire application as one generated output. I shared terminal errors, test results, and page output so that changes could be checked against the actual application.

I did not treat generated code or pricing information as automatically correct. One important example was the model-pricing catalogue. Some initial model entries did not correspond to the actual model choices in the application. I checked the mismatch against the model dropdown and worked on correcting the catalogue rather than assuming the generated entries were valid.

I also used automated tests and production builds to check the implementation. I would not trust an AI-generated cost calculation, security implementation, or pricing claim without verification.

The biggest lesson was that AI tools can speed up development, but the developer still needs to understand the code, test the result, and take responsibility for decisions. I also learned that asking for complete file replacements was easier for me to follow than applying many small code edits.

## 5. Self-rating

**Discipline — 7/10:** I worked through the project in stages, continued after errors, and completed several implementation and documentation tasks. I still need to improve how I record dated progress and maintain commits across different days.

**Code quality — 6/10:** I used TypeScript, separated pricing and validation logic, and added automated tests. However, some production requirements and pricing verification still need improvement.

**Design sense — 7/10:** I focused on a clear workload form, readable results, and a consistent visual identity. More accessibility and real-user testing would help improve the experience.

**Problem-solving — 7/10:** I worked through installation issues, compilation errors, pricing changes, and test failures by checking outputs and making corrections. I still need more independent debugging experience.

**Product thinking — 6/10:** I considered the user problem, manual fallback, cost transparency, and possible business model. However, I have not yet validated the product with real customer conversations, so my assumptions still need testing.