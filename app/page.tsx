
const providers = ["OpenAI", "Anthropic", "Google Gemini", "Mistral", "DeepSeek", "Groq"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d18] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="/" className="text-2xl font-bold tracking-tight">
          <span className="text-cyan-400">meter</span>line
        </a>

        <div className="hidden gap-8 text-sm text-slate-300 md:flex">
          <a href="#how-it-works" className="hover:text-cyan-400">How it works</a>
          <a href="#providers" className="hover:text-cyan-400">Providers</a>
          <a href="#benefits" className="hover:text-cyan-400">Benefits</a>
        </div>

        <a href="/workload" className="rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300">
          Get started →
        </a>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            ✦ Smarter AI spending starts here
          </div>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Stop overpaying for <span className="text-cyan-400">AI.</span>
            <br />
            Start optimizing.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            Find the most cost-effective LLMs for your workload.
            Compare providers, discover cheaper alternatives, and
            reduce your AI API spending without sacrificing quality.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="/workload" className="rounded-lg bg-cyan-400 px-7 py-4 font-bold text-slate-950 hover:bg-cyan-300">
              Analyze your AI costs →
            </a>
            <a href="#providers" className="rounded-lg border border-slate-700 px-7 py-4 font-semibold text-white hover:border-cyan-400">
              Explore providers
            </a>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Built for developers, startups, and AI-powered businesses.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-[#111a2b] p-7 shadow-2xl shadow-cyan-950/30">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your AI cost overview</h2>
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400">Illustrative example</span>
          </div>

          <p className="mt-8 text-sm text-slate-400">Potential monthly savings</p>
          <div className="mt-2 text-5xl font-bold text-emerald-400">$1,240</div>

          <div className="mt-8 space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-300">Current AI spending</span>
                <span>$2,000 / month</span>
              </div>
              <div className="h-3 rounded-full bg-slate-700">
                <div className="h-3 w-full rounded-full bg-slate-400" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-300">Optimized spending</span>
                <span className="text-emerald-400">$760 / month</span>
              </div>
              <div className="h-3 rounded-full bg-slate-700">
                <div className="h-3 w-[38%] rounded-full bg-emerald-400" />
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-800/80 p-4">
              <p className="text-xs text-slate-400">Annual savings</p>
              <p className="mt-2 text-2xl font-bold">$14,880</p>
            </div>
            <div className="rounded-xl bg-slate-800/80 p-4">
              <p className="text-xs text-slate-400">Cost reduction</p>
              <p className="mt-2 text-2xl font-bold text-emerald-400">62%</p>
            </div>
          </div>

          <p className="mt-5 text-xs text-slate-500">
            Example figures only. Actual savings depend on your workload.
          </p>
        </div>
      </section>

      <section id="providers" className="border-y border-slate-800 bg-[#0d1422] px-6 py-12">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Compare models across leading providers
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            {providers.map((provider) => (
              <span key={provider} className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-medium text-slate-300">
                {provider}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="font-semibold text-cyan-400">SIMPLE PROCESS</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Optimize in three steps</h2>
          <p className="mt-4 text-slate-400">
            Understand your workload. Discover savings. Make smarter decisions.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { number: "01", title: "Describe your workload", description: "Tell us which AI models you use, your monthly requests, and token usage." },
            { number: "02", title: "Analyze your costs", description: "Compare model prices and identify opportunities for caching, batching, and routing." },
            { number: "03", title: "Save on AI spending", description: "Get clear recommendations and a cost optimization report." },
          ].map((step) => (
            <div key={step.number} className="rounded-2xl border border-slate-700 bg-[#111a2b] p-8">
              <p className="text-3xl font-bold text-cyan-400">{step.number}</p>
              <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="benefits" className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 px-8 py-12 text-center md:px-16">
          <h2 className="text-3xl font-bold">Your AI budget deserves better.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Make every token count. Find smarter ways to use AI and build
            more efficient applications.
          </p>
          <a href="/workload" className="mt-8 inline-block rounded-lg bg-cyan-400 px-7 py-4 font-bold text-slate-950 hover:bg-cyan-300">
            Start optimizing →
          </a>
        </div>
      </section>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 Meterline. Built to make AI more affordable.
      </footer>
    </main>
  );
}
