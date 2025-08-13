import { useSignal } from "@preact/signals";
import { define } from "../utils.ts";
import Counter from "../islands/Counter.tsx";

export default define.page(function Home() {
  const count = useSignal(3);

  return (
    <div class="relative min-h-screen overflow-hidden animated-gradient">
      <div class="pointer-events-none absolute inset-0">
        <div class="absolute -top-20 -left-16 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-blob"></div>
        <div class="absolute top-10 -right-12 w-80 h-80 bg-sky-300 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div class="absolute -bottom-16 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-300 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div class="relative px-6 py-16 md:py-24">
        <div class="max-w-3xl mx-auto text-center">
          <div class="inline-flex items-center justify-center rounded-2xl ring-8 ring-white/30 shadow-xl bg-white/30 backdrop-blur p-3">
            <img
              class="h-16 w-16"
              src="/logo.svg"
              width="128"
              height="128"
              alt="the Fresh logo: a sliced lemon dripping with juice"
            />
          </div>

          <h1 class="mt-6 text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 via-sky-600 to-amber-600 bg-clip-text text-transparent">
            Welcome to Fresh
          </h1>

          <p class="mt-4 text-lg md:text-xl text-slate-700/90">
            Try updating this message in the <code class="mx-2">./routes/index.tsx</code> file, and refresh!
          </p>

          <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://fresh.deno.dev/docs"
              class="group inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-5 py-3 shadow-lg shadow-slate-900/20 transition hover:shadow-xl hover:brightness-110"
            >
              <span>Get Started</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5 transition-transform group-hover:translate-x-0.5">
                <path fill-rule="evenodd" d="M3.75 12a.75.75 0 0 1 .75-.75h13.19l-4.72-4.72a.75.75 0 1 1 1.06-1.06l6 6a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 1 1-1.06-1.06l4.72-4.72H4.5a.75.75 0 0 1-.75-.75Z" clip-rule="evenodd" />
              </svg>
            </a>

            <a
              href="/api2/you"
              class="inline-flex items-center gap-2 rounded-xl bg-white/60 px-5 py-3 border border-slate-300/60 text-slate-800 backdrop-blur shadow-sm transition hover:bg-white/80"
            >
              Try the API
            </a>
          </div>

          <div class="mt-12 glass-card rounded-2xl border shadow-xl p-6 md:p-8">
            <h2 class="text-xl font-semibold text-slate-800">Play with the Counter</h2>
            <p class="mt-1 text-slate-600">Interactive islands hydrate only what is needed.</p>
            <div class="mt-4 flex justify-center">
              <Counter count={count} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
