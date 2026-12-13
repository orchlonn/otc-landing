"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  Bot,
  CircleCheck,
  Headphones,
  Hourglass,
  LoaderCircle,
  Package,
  Receipt,
  RotateCcw,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

type Step = { text: string; approver?: string };
type Scenario = {
  id: string;
  team: string;
  process: string;
  summary: string;
  Icon: LucideIcon;
  steps: Step[];
  outcome: string;
};

const SCENARIOS: Scenario[] = [
  {
    id: "finance",
    team: "Finance",
    process: "Invoice processing",
    summary: "Reads supplier invoices, matches them to orders and posts them to your ERP.",
    Icon: Receipt,
    steps: [
      { text: "Read a new invoice from the accounts inbox" },
      { text: "Extracted the supplier, line items and PO number" },
      { text: "Matched it to purchase order PO-8812" },
      { text: "Found a 4.8% price difference", approver: "the finance manager" },
      { text: "Posted the invoice to the ERP and scheduled payment" },
    ],
    outcome: "Invoices are processed the day they arrive. Finance only reviews the exceptions.",
  },
  {
    id: "support",
    team: "Customer support",
    process: "Support requests",
    summary: "Answers routine customer emails and handles returns and replacements.",
    Icon: Headphones,
    steps: [
      { text: "Read a customer email about a damaged order" },
      { text: "Looked up order #58213 and its delivery status" },
      { text: "Checked the returns policy: eligible for a replacement" },
      { text: "Drafted a reply and a replacement order", approver: "the support lead" },
      { text: "Sent the reply and updated the CRM" },
    ],
    outcome: "Customers hear back in minutes, and your team focuses on the tricky cases.",
  },
  {
    id: "operations",
    team: "Operations",
    process: "Stock replenishment",
    summary: "Watches stock levels and drafts purchase orders before items run out.",
    Icon: Package,
    steps: [
      { text: "Pulled current stock levels from the warehouse system" },
      { text: "Forecast demand for the next 14 days" },
      { text: "Found 3 products about to drop below safety stock" },
      { text: "Drafted purchase orders for 2 suppliers", approver: "the operations manager" },
      { text: "Sent the orders and updated the ERP" },
    ],
    outcome: "Shortages are caught days ahead, not when a shelf is already empty.",
  },
  {
    id: "hr",
    team: "HR",
    process: "Employee onboarding",
    summary: "Sets up accounts, equipment and a first-week plan for every new hire.",
    Icon: UserPlus,
    steps: [
      { text: "Read the signed offer letter from HR" },
      { text: "Created email, chat and payroll accounts" },
      { text: "Requested a laptop for the start date", approver: "IT" },
      { text: "Booked first-week meetings with the manager and team" },
      { text: "Sent a welcome pack to the new hire" },
    ],
    outcome: "New hires arrive to working accounts, a laptop and a plan for week one.",
  },
];

export function AgentShowcase() {
  const [active, setActive] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(i: number, focus = false) {
    setActive(i);
    setRunKey((k) => k + 1);
    if (focus) tabs.current[i]?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const n = SCENARIOS.length;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i + 1) % n
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next >= 0) {
      e.preventDefault();
      select(next, true);
    }
  }

  const scenario = SCENARIOS[active];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div
        role="tablist"
        aria-label="Example processes"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pt-1 pb-2 sm:mx-0 sm:px-1 lg:col-span-5 lg:flex-col lg:overflow-visible lg:p-0"
      >
        {SCENARIOS.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={selected}
              aria-controls={selected ? `panel-${s.id}` : undefined}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`group flex shrink-0 cursor-pointer items-start gap-4 rounded-2xl border bg-white p-4 text-left transition-[border-color,box-shadow] lg:p-5 ${
                selected
                  ? "border-[#cbbcff] shadow-[0_0_0_4px_rgba(124,92,255,0.14),0_12px_28px_-16px_rgba(98,70,234,0.45)]"
                  : "border-line hover:border-[#d6d4e0]"
              }`}
            >
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                  selected
                    ? "bg-gradient-to-br from-violet to-lilac text-night"
                    : "bg-subtle text-mute"
                }`}
              >
                <s.Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-mute">{s.team}</span>
                <span className="block font-semibold whitespace-nowrap text-ink">{s.process}</span>
                <span className="mt-1 hidden text-sm leading-relaxed text-mute lg:block">
                  {s.summary}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${scenario.id}`}
        aria-labelledby={`tab-${scenario.id}`}
        className="lg:col-span-7"
      >
        <RunCard
          key={`${scenario.id}-${runKey}`}
          scenario={scenario}
          onReplay={() => setRunKey((k) => k + 1)}
        />
      </div>
    </div>
  );
}

function RunCard({ scenario, onReplay }: { scenario: Scenario; onReplay: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(0);

  // Start once the card is on screen so the run isn't missed.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    if (reduce) {
      timers.push(window.setTimeout(() => setDone(scenario.steps.length), 0));
    } else {
      let t = 500;
      scenario.steps.forEach((step, i) => {
        t += step.approver ? 2600 : 1150;
        timers.push(window.setTimeout(() => setDone(i + 1), t));
      });
    }
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [started, scenario]);

  const total = scenario.steps.length;
  const finished = done === total;
  const current = started && !finished ? scenario.steps[done] : undefined;
  const waiting = Boolean(current?.approver);

  return (
    <div ref={ref} className="card flex h-full flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-violet to-lilac">
            <Bot className="size-5 text-night" />
          </span>
          <div>
            <p className="font-semibold text-ink">{scenario.process} agent</p>
            <p className="text-sm text-mute">{scenario.team}</p>
          </div>
        </div>
        <StatusPill state={finished ? "done" : waiting ? "waiting" : "running"} />
      </div>

      <div className="px-5 pt-5 sm:px-6">
        <div className="flex items-center justify-between text-sm text-mute">
          <span>Progress</span>
          <span className="tabular-nums">
            {done} of {total} steps
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#ececf2]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet to-lilac transition-[width] duration-700 ease-out"
            style={{ width: `${(done / total) * 100}%` }}
          />
        </div>
      </div>

      <ol className="flex-1 space-y-1 px-3 py-4 sm:px-4">
        {scenario.steps.map((step, i) => {
          const state = i < done ? "done" : i === done && started ? "active" : "pending";
          return (
            <li
              key={step.text}
              className={`flex gap-3 rounded-xl px-2 py-2.5 transition-colors sm:px-3 ${
                state === "active" ? "bg-subtle" : ""
              }`}
            >
              <StepIcon state={state} approval={Boolean(step.approver)} />
              <div className="min-w-0">
                <p
                  className={`text-[0.9375rem] leading-snug ${
                    state === "pending" ? "text-faint" : "text-ink"
                  }`}
                >
                  {step.text}
                  <span className="sr-only">
                    {state === "done" ? " (done)" : state === "active" ? " (in progress)" : ""}
                  </span>
                </p>
                {step.approver && (
                  <p
                    className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.8125rem] font-medium transition-opacity duration-300 ${
                      state === "pending" ? "opacity-0" : "opacity-100"
                    } ${
                      state === "done"
                        ? "border-[#bbf0d6] bg-[#ecfdf5] text-success"
                        : "border-[#f3dfb8] bg-[#fff6e6] text-amber-ink"
                    }`}
                    aria-hidden={state === "pending"}
                  >
                    {state === "done"
                      ? `Approved by ${step.approver}`
                      : `Waiting for approval from ${step.approver}`}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex min-h-[5.5rem] flex-wrap items-center justify-between gap-4 border-t border-line bg-subtle px-5 py-4 sm:px-6">
        <p aria-live="polite" className="max-w-md text-[0.9375rem] leading-snug text-mute">
          {finished ? (
            <>
              <span className="font-semibold text-ink">Result: </span>
              {scenario.outcome}
            </>
          ) : (
            "The agent pauses whenever a person needs to decide."
          )}
        </p>
        {finished && (
          <button type="button" onClick={onReplay} className="btn btn-ghost !px-4 !py-2 text-sm">
            <RotateCcw className="size-4" />
            Replay
          </button>
        )}
      </div>
    </div>
  );
}

function StatusPill({ state }: { state: "running" | "waiting" | "done" }) {
  const styles = {
    running: { label: "Running", cls: "border-[#d9ceff] bg-[#f3efff] text-violet-ink", dot: "bg-violet" },
    waiting: { label: "Needs approval", cls: "border-[#f3dfb8] bg-[#fff6e6] text-amber-ink", dot: "bg-amber" },
    done: { label: "Completed", cls: "border-[#bbf0d6] bg-[#ecfdf5] text-success", dot: "bg-emerald" },
  }[state];
  return (
    <span className={`chip ${styles.cls}`}>
      <span className="relative flex size-2">
        {state !== "done" && (
          <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-70 ${styles.dot}`} />
        )}
        <span className={`relative inline-flex size-2 rounded-full ${styles.dot}`} />
      </span>
      {styles.label}
    </span>
  );
}

function StepIcon({
  state,
  approval,
}: {
  state: "done" | "active" | "pending";
  approval: boolean;
}) {
  if (state === "done") {
    return <CircleCheck aria-hidden className="mt-px size-5 shrink-0 text-success" />;
  }
  if (state === "active") {
    return approval ? (
      <Hourglass aria-hidden className="mt-px size-5 shrink-0 text-amber-ink" />
    ) : (
      <LoaderCircle aria-hidden className="mt-px size-5 shrink-0 animate-spin text-violet-ink" />
    );
  }
  return (
    <span
      aria-hidden
      className="mt-[3px] ml-[2px] size-4 shrink-0 rounded-full border-[1.5px] border-[#d6d4e0]"
    />
  );
}
