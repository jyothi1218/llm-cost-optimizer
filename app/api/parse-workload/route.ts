import { NextResponse } from "next/server";
import { isValidWorkloadIntake } from "@/lib/workload-validation";

const SYSTEM_PROMPT = `
Extract workload details from the user's description.

Return ONLY a JSON object with these fields:
{
  "provider": "OpenAI",
  "model": "GPT-4o",
  "requests": 100000,
  "inputTokens": 1000,
  "outputTokens": 500,
  "task": "General chat",
  "quality": "Balanced",
  "cachedShare": 0,
  "batchShare": 0
}

Allowed providers:
OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq.

Allowed tasks:
General chat, Customer support, Code generation,
Summarization, Data extraction, Content generation.

Allowed quality values:
Lowest cost, Balanced, Highest quality.

Rules:
- Use only information provided by the user.
- Use defaults only for missing values.
- Do not invent precise values.
- requests, inputTokens, outputTokens must be numbers.
- cachedShare and batchShare must be percentages from 0 to 100.
- Return JSON only, without Markdown.
`;

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("description" in body) ||
      typeof body.description !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a workload description.",
        },
        { status: 400 }
      );
    }

    const description = body.description.trim();

    if (!description || description.length > 2000) {
      return NextResponse.json(
        {
          success: false,
          fallback: true,
          error: "Description must contain between 1 and 2000 characters.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          fallback: true,
          error:
            "AI parsing is not configured. Please enter your workload details manually.",
        },
        { status: 503 }
      );
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: description },
        ],
        response_format: { type: "json_object" },
        temperature: 0,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          fallback: true,
          error: "AI parsing failed. Please enter your details manually.",
        },
        { status: 502 }
      );
    }

    const result = await response.json();
    const content = result.choices?.[0]?.message?.content;

    if (typeof content !== "string") {
      return NextResponse.json(
        {
          success: false,
          fallback: true,
          error: "AI returned an invalid response.",
        },
        { status: 502 }
      );
    }

    let parsed: unknown;

    try {
      parsed = JSON.parse(content);
    } catch {
      return NextResponse.json(
        {
          success: false,
          fallback: true,
          error: "AI returned invalid JSON.",
        },
        { status: 502 }
      );
    }

    if (!isValidWorkloadIntake(parsed)) {
      return NextResponse.json(
        {
          success: false,
          fallback: true,
          error: "AI returned invalid workload details. Please enter them manually.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      workload: parsed,
      message: "Workload description parsed successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        fallback: true,
        error: "Unable to process the description. Please try manual entry.",
      },
      { status: 400 }
    );
  }
}