"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Loader2,
  Sparkles,
  Zap,
} from "lucide-react";

type Phase = "idle" | "loading" | "board";

type Task = { id: string; title: string; hint?: string };

const MOCK_COLUMNS: { id: string; title: string; icon: typeof Circle; tasks: Task[] }[] = [
  {
    id: "todo",
    title: "To Do",
    icon: Circle,
    tasks: [
      {
        id: "t1",
        title: "Set up CI/CD with GitHub Actions",
        hint: "Lint, test, and deploy previews on every PR.",
      },
      {
        id: "t2",
        title: "Document REST API with OpenAPI",
        hint: "Publish Swagger UI for internal stakeholders.",
      },
      {
        id: "t3",
        title: "Harden production secrets & env config",
        hint: "Vault or managed secrets; rotate keys before launch.",
      },
    ],
  },
  {
    id: "doing",
    title: "In Progress",
    icon: Zap,
    tasks: [
      {
        id: "d1",
        title: "Implement auth with sessions & OAuth",
        hint: "NextAuth (Auth.js) + role-based middleware.",
      },
      {
        id: "d2",
        title: "Build CRUD API for core resources",
        hint: "Validation with Zod; consistent error shapes.",
      },
      {
        id: "d3",
        title: "Wire TanStack Query on the dashboard",
        hint: "Optimistic updates for task mutations.",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    icon: CheckCircle2,
    tasks: [
      {
        id: "c1",
        title: "Bootstrap Next.js 16 + TypeScript",
        hint: "App Router, strict mode, ESLint flat config.",
      },
      {
        id: "c2",
        title: "Design DB schema & run migrations",
        hint: "Prisma migrate; indexes for hot queries.",
      },
      {
        id: "c3",
        title: "Ship responsive layout shell & nav",
        hint: "Dark-first tokens; keyboard-friendly focus rings.",
      },
    ],
  },
];

export default function Home() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [goal, setGoal] = useState("");

  useEffect(() => {
    document.title = "ForgeFlow — AI productivity";
  }, []);

  const handleGenerate = useCallback(() => {
    if (phase === "loading") return;
    setPhase("loading");
    window.setTimeout(() => setPhase("board"), 3000);
  }, [phase]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07080c] text-zinc-100">
      <style>{`
        @keyframes ff-fade-up {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .ff-fade-up { animation: ff-fade-up 0.45s ease-out forwards; }
        .ff-fade-up-slow { animation: ff-fade-up 0.6s ease-out forwards; }
      `}</style>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.35),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_0%,rgba(59,130,246,0.12),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_0%_100%,rgba(236,72,153,0.08),transparent)]"
        aria-hidden
      />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <header className="mb-10 flex flex-col items-center text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium tracking-wide text-zinc-400 shadow-lg shadow-black/20 backdrop-blur-md transition-colors hover:border-violet-500/30 hover:text-zinc-300">
            <Sparkles className="size-3.5 text-violet-400" aria-hidden />
            AI productivity
          </div>
          <h1 className="bg-gradient-to-br from-white via-zinc-100 to-zinc-500 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl md:text-6xl">
            ForgeFlow
          </h1>
          <p className="mt-3 max-w-lg text-sm text-zinc-500 sm:text-base">
            Turn a plain-language goal into a structured workflow your team can
            execute—starting with a smart Kanban you can refine.
          </p>
        </header>

        <section
          className="mx-auto w-full max-w-2xl rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1 shadow-2xl shadow-violet-950/20 backdrop-blur-xl transition-shadow duration-500 hover:border-white/[0.12] hover:shadow-violet-900/25"
          aria-label="Describe your project"
        >
          <div className="rounded-[0.9rem] bg-gradient-to-b from-white/[0.06] to-transparent p-5 sm:p-6">
            <label htmlFor="goal" className="sr-only">
              Describe your project goal
            </label>
            <textarea
              id="goal"
              rows={4}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Describe your project goal…"
              className="w-full resize-none rounded-xl border border-white/[0.06] bg-[#0c0d12]/80 px-4 py-3.5 text-[15px] leading-relaxed text-zinc-100 placeholder:text-zinc-600 outline-none ring-0 transition-[border-color,box-shadow] duration-200 focus:border-violet-500/40 focus:shadow-[0_0_0_3px_rgba(139,92,246,0.15)]"
            />
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-zinc-600">
                ForgeFlow will suggest columns and tasks you can edit later.
              </p>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={phase === "loading"}
                className="group relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition-[transform,box-shadow,filter] duration-200 hover:scale-[1.02] hover:shadow-violet-600/35 hover:brightness-110 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <Sparkles className="relative size-4" aria-hidden />
                <span className="relative">Generate AI Workflow</span>
              </button>
            </div>
          </div>
        </section>

        {phase === "loading" && (
          <div
            className="ff-fade-up mt-12 flex flex-col items-center justify-center"
            role="status"
            aria-live="polite"
          >
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-10 py-8 backdrop-blur-md">
              <Loader2
                className="size-10 animate-spin text-violet-400"
                aria-hidden
              />
              <p className="text-sm font-medium text-zinc-300">
                AI is analyzing your goal…
              </p>
            </div>
          </div>
        )}

        {phase === "board" && (
          <div className="ff-fade-up-slow mt-12">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-white sm:text-xl">
                Workflow
              </h2>
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                Building a Full-Stack Web App
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {MOCK_COLUMNS.map((col) => {
                const Icon = col.icon;
                return (
                  <div
                    key={col.id}
                    className="flex flex-col rounded-2xl border border-white/[0.07] bg-[#0a0b10]/90 p-4 shadow-xl shadow-black/40 backdrop-blur-md transition-[border-color,transform] duration-300 hover:border-white/[0.12] hover:-translate-y-0.5"
                  >
                    <div className="mb-4 flex items-center gap-2 border-b border-white/[0.06] pb-3">
                      <Icon
                        className={`size-4 shrink-0 ${
                          col.id === "done"
                            ? "text-emerald-400"
                            : col.id === "doing"
                              ? "text-amber-400"
                              : "text-zinc-500"
                        }`}
                        aria-hidden
                      />
                      <h3 className="text-sm font-semibold tracking-tight text-zinc-200">
                        {col.title}
                      </h3>
                      <span className="ml-auto rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium tabular-nums text-zinc-500">
                        {col.tasks.length}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {col.tasks.map((task) => (
                        <li key={task.id}>
                          <article className="group cursor-default rounded-xl border border-white/[0.05] bg-gradient-to-br from-white/[0.05] to-transparent p-3.5 transition-[border-color,box-shadow,transform] duration-200 hover:border-violet-500/25 hover:shadow-[0_8px_30px_-12px_rgba(139,92,246,0.35)] hover:-translate-y-px">
                            <p className="text-sm font-medium leading-snug text-zinc-100">
                              {task.title}
                            </p>
                            {task.hint && (
                              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 transition-colors group-hover:text-zinc-400">
                                {task.hint}
                              </p>
                            )}
                          </article>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
