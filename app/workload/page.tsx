
"use client";

import { useState } from "react";

export default function WorkloadPage() {
  const [provider, setProvider] = useState("OpenAI");
  const [model, setModel] = useState("GPT-4o");
  const [requests, setRequests] = useState("100000");
  const [inputTokens, setInputTokens] = useState("1000");
  const [outputTokens, setOutputTokens] = useState("500");
  const [task, setTask] = useState("General chat");
  const [quality, setQuality] = useState("Balanced");
  const [cachedShare, setCachedShare] = useState("0");
  const [batchShare, setBatchShare] = useState("0");

  const [description, setDescription] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [aiParsed, setAiParsed] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleParse() {
    setAiMessage("");
    setError("");
    setAiParsed(false);

    if (!description.trim()) {
      setAiMessage("Please describe your AI workload first.");
      return;
    }

    setIsParsing(true);

    try {
      const response = await fetch("/api/parse-workload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setAiMessage(
          result.error ||
            "AI parsing is unavailable. You can enter your details manually."
        );
        return;
      }

      const workload = result.workload;

      setProvider(workload.provider);
      setModel(workload.model);
      setRequests(String(workload.requests));
      setInputTokens(String(workload.inputTokens));
      setOutputTokens(String(workload.outputTokens));
      setTask(workload.task);
      setQuality(workload.quality);
      setCachedShare(String(workload.cachedShare));
      setBatchShare(String(workload.batchShare));

      setAiParsed(true);
      setAiMessage(
        "Workload details extracted. Please review and edit the fields below."
      );
    } catch {
      setAiMessage(
        "Unable to connect to the AI service. Please enter your details manually."
      );
    } finally {
      setIsParsing(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    const data = {
      provider,
      model,
      requests,
      inputTokens,
      outputTokens,
      task,
      quality,
      cachedShare,
      batchShare,
    };

    const workload = {
      provider,
      model,
      requests: Number(requests),
      inputTokens: Number(inputTokens),
      outputTokens: Number(outputTokens),
      task,
      quality,
      cachedShare: Number(cachedShare),
      batchShare: Number(batchShare),
    };

    try {
      const response = await fetch("/api/workload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ workload }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(
          result.error ||
            "Unable to validate your workload. Please try again."
        );
        setIsSubmitting(false);
        return;
      }

      sessionStorage.setItem("workload", JSON.stringify(data));
      window.location.href = "/results";
    } catch {
      setError(
        "Unable to connect to the server. Please check your connection and try again."
      );
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080d18] px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-cyan-400 hover:underline">
          ← Back to home
        </a>

        <div className="mt-8">
          <p className="font-semibold uppercase tracking-widest text-cyan-400">
            Workload analysis
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Tell us about your AI usage
          </h1>

          <p className="mt-4 leading-7 text-slate-400">
            Enter your current LLM usage details. We'll use these details
            to compare model costs and find optimization opportunities.
          </p>
        </div>

        <section className="mt-10 rounded-2xl border border-cyan-500/30 bg-[#111a2b] p-8">
          <p className="font-semibold text-cyan-400">
            AI workload assistant
          </p>

          <h2 className="mt-2 text-xl font-bold">
            Describe your AI usage in plain English
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            For example: I have 50,000 monthly requests, around 1,000
            input tokens and 500 output tokens per request. I use AI
            mainly for customer support.
          </p>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={2000}
            rows={4}
            placeholder="Describe your AI workload here..."
            className="mt-5 w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white placeholder:text-slate-500"
          />

          <p className="mt-2 text-right text-xs text-slate-500">
            {description.length}/2000 characters
          </p>

          <button
            type="button"
            onClick={handleParse}
            disabled={isParsing}
            className="mt-4 w-full rounded-lg border border-cyan-400 px-6 py-3 font-semibold text-cyan-300 hover:bg-cyan-400/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isParsing ? "Parsing workload..." : "Parse workload with AI →"}
          </button>

          {aiMessage && (
            <p
              className={`mt-4 rounded-lg border p-4 text-sm ${
                aiParsed
                  ? "border-green-500/40 bg-green-500/10 text-green-300"
                  : "border-amber-500/40 bg-amber-500/10 text-amber-300"
              }`}
            >
              {aiMessage}
            </p>
          )}
        </section>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-7 rounded-2xl border border-slate-700 bg-[#111a2b] p-8"
        >
          <div>
            <h2 className="text-xl font-bold">Review your workload</h2>

            <p className="mt-2 text-sm text-slate-400">
              {aiParsed
                ? "These fields were extracted by AI. Review and edit them before continuing."
                : "You can fill in these fields manually if AI parsing is unavailable."}
            </p>
          </div>

          {aiParsed && (
            <p className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-sm text-cyan-300">
              AI-filled values — please verify every field before analyzing.
            </p>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Current AI provider
            </label>

            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white"
            >
              {[
                "OpenAI",
                "Anthropic",
                "Google Gemini",
                "Mistral",
                "DeepSeek",
                "Groq",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Current model
            </label>

            <input
              required
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="Enter your model name (e.g. GPT-4o)"
              className="w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white placeholder:text-slate-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Monthly requests
            </label>

            <input
              required
              type="number"
              min="1"
              value={requests}
              onChange={(e) => setRequests(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Average input tokens per request
              </label>

              <input
                required
                type="number"
                min="0"
                value={inputTokens}
                onChange={(e) => setInputTokens(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Average output tokens per request
              </label>

              <input
                required
                type="number"
                min="0"
                value={outputTokens}
                onChange={(e) => setOutputTokens(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              What is your main AI task?
            </label>

            <select
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white"
            >
              {[
                "General chat",
                "Customer support",
                "Code generation",
                "Summarization",
                "Data extraction",
                "Content generation",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Required response quality
            </label>

            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white"
            >
              {["Lowest cost", "Balanced", "Highest quality"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Repeated-prefix share (%)
            </label>

            <p className="mb-3 text-sm text-slate-400">
              What percentage of your input tokens repeat across requests
              and could potentially benefit from prompt caching?
            </p>

            <input
              type="number"
              min="0"
              max="100"
              value={cachedShare}
              onChange={(e) => setCachedShare(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Batch-eligible share (%)
            </label>

            <p className="mb-3 text-sm text-slate-400">
              What percentage of your requests can wait for asynchronous
              batch processing instead of needing an immediate response?
            </p>

            <input
              type="number"
              min="0"
              max="100"
              value={batchShare}
              onChange={(e) => setBatchShare(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#080d18] p-4 text-white"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-cyan-400 px-6 py-4 font-bold text-slate-950 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Validating workload..." : "Analyze my AI costs →"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Your workload details will be used to prepare your cost analysis.
        </p>
      </div>
    </main>
  );
}
