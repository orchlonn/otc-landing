import {
  Bot,
  ChevronRight,
  CircleCheck,
  Cloud,
  Database,
  GraduationCap,
  Lock,
  MessageSquareText,
  ScrollText,
  ShieldCheck,
  UserCheck,
  Waypoints,
  Zap,
} from "lucide-react";

/* Small, decorative illustrations for each service card. */

const panel = "panel flex flex-1 flex-col justify-center p-5";

export function AgentDesignVisual() {
  const steps = ["Goal", "Plan", "Tools", "Act"];
  return (
    <div aria-hidden className={panel}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2.5 text-sm font-medium text-ink">
          <span className="grid size-7 place-items-center rounded-lg border border-line bg-white">
            <Waypoints className="size-4 text-brand-600" />
          </span>
          Agent blueprint
        </span>
        <span className="chip text-mute">Draft</span>
      </div>
      <div className="flex items-center">
        {steps.map((s, i) => (
          <div key={s} className="contents">
            <span
              className={`chip ${i === 3 ? "border-brand-200 bg-brand-50 text-brand-700" : ""}`}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <span className="h-px min-w-3 flex-1 bg-gradient-to-r from-[#cfccdc] to-[#e8e6ef]" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-end pr-[12%]">
        <span className="h-5 border-l border-dashed border-amber" />
      </div>
      <div className="flex justify-end">
        <span className="chip border-[#f3dfb8] bg-[#fff6e6] text-amber-ink">
          <UserCheck className="size-3.5" />
          Human review for risky actions
        </span>
      </div>
    </div>
  );
}

export function AgentBuildVisual() {
  const rows = [
    "Connected to email and the ERP",
    "Approval flow configured",
    "Tested on your real data",
  ];
  return (
    <div aria-hidden className={panel}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2.5 text-sm font-medium text-ink">
          <span className="grid size-7 place-items-center rounded-lg bg-brand-600">
            <Bot className="size-4 text-white" />
          </span>
          Invoice agent
        </span>
        <span className="chip border-[#bbf0d6] bg-[#ecfdf5] text-success">
          <span className="size-1.5 rounded-full bg-emerald" />
          Live
        </span>
      </div>
      <ul className="mt-4 space-y-2.5 text-sm text-mute">
        {rows.map((r) => (
          <li key={r} className="flex items-center gap-2.5">
            <CircleCheck className="size-4 shrink-0 text-success" />
            {r}
          </li>
        ))}
        <li className="flex items-center gap-2.5">
          <Zap className="size-4 shrink-0 text-brand-600" />
          Monitoring every run in production
        </li>
      </ul>
    </div>
  );
}

export function EnablementVisual() {
  const items = [
    { label: "AI usage policy", Icon: ScrollText },
    { label: "Team training", Icon: GraduationCap },
    { label: "Internal assistant", Icon: MessageSquareText },
  ];
  const people = [
    "var(--color-brand-600)",
    "var(--color-brand-300)",
    "var(--color-amber)",
    "#34d399",
    "var(--color-brand-800)",
  ];
  return (
    <div aria-hidden className={panel}>
      <div className="flex flex-wrap gap-2">
        {items.map(({ label, Icon }) => (
          <span key={label} className="chip">
            <Icon className="size-3.5 text-brand-600" />
            {label}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex -space-x-2">
          {people.map((c) => (
            <span
              key={c}
              className="size-7 rounded-full border-2 border-white"
              style={{ background: `linear-gradient(135deg, ${c}, color-mix(in oklab, ${c} 65%, white))` }}
            />
          ))}
        </div>
        <span className="text-sm text-mute">Every team, using AI safely</span>
      </div>
    </div>
  );
}

export function SecureAppsVisual() {
  return (
    <div aria-hidden className={`relative ${panel}`}>
      <div className="flex items-end gap-3">
        <div className="flex-1 overflow-hidden rounded-lg border border-line bg-white shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-line px-2.5 py-2">
            <span className="size-1.5 rounded-full bg-[#d9d8e1]" />
            <span className="size-1.5 rounded-full bg-[#d9d8e1]" />
            <span className="size-1.5 rounded-full bg-[#d9d8e1]" />
            <span className="ml-2 flex flex-1 items-center gap-1 rounded bg-subtle px-1.5 py-0.5 text-[0.625rem] text-mute">
              <Lock className="size-2.5 text-success" />
              app.yourcompany.com
            </span>
          </div>
          <div className="space-y-1.5 p-2.5">
            <span className="block h-1.5 w-3/4 rounded bg-[#ecebf1]" />
            <span className="block h-1.5 w-1/2 rounded bg-[#ecebf1]" />
            <span className="block h-1.5 w-2/3 rounded bg-[#ecebf1]" />
          </div>
        </div>
        <div className="w-12 shrink-0 rounded-lg border border-line bg-white p-1.5 shadow-sm">
          <span className="mx-auto block h-1 w-4 rounded bg-[#d9d8e1]" />
          <span className="mt-2 block h-1.5 rounded bg-[#ecebf1]" />
          <span className="mt-1 block h-1.5 w-2/3 rounded bg-[#ecebf1]" />
          <span className="mt-1 block h-6 rounded bg-brand-100" />
        </div>
      </div>
      <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#bbf0d6] bg-white shadow-[0_8px_24px_-6px_rgba(4,120,87,0.4)]">
        <ShieldCheck className="size-6 text-success" />
      </span>
    </div>
  );
}

export function CustomSoftwareVisual() {
  const bars = [40, 65, 50, 80, 60, 95];
  return (
    <div aria-hidden className="panel flex flex-1 items-center gap-3 p-4">
      <div className="w-10 shrink-0 space-y-2 border-r border-line pr-3">
        <span className="block size-4 rounded bg-brand-600" />
        <span className="block h-1.5 rounded bg-[#d9d8e1]" />
        <span className="block h-1.5 rounded bg-[#e6e5ec]" />
        <span className="block h-1.5 rounded bg-[#e6e5ec]" />
      </div>
      <div className="flex-1">
        <div className="flex gap-2">
          <span className="flex-1 rounded-md border border-line bg-white p-2">
            <span className="block h-1.5 w-1/2 rounded bg-[#e6e5ec]" />
            <span className="mt-1.5 block h-2.5 w-3/4 rounded bg-[#cdcad9]" />
          </span>
          <span className="flex-1 rounded-md border border-line bg-white p-2">
            <span className="block h-1.5 w-1/2 rounded bg-[#e6e5ec]" />
            <span className="mt-1.5 block h-2.5 w-2/3 rounded bg-brand-400" />
          </span>
        </div>
        <div className="mt-2 flex h-14 items-end gap-1.5 rounded-md border border-line bg-white p-2">
          {/* Light bars with the latest one picked out in the brand color. */}
          {bars.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm ${i === bars.length - 1 ? "bg-brand-600" : "bg-brand-200"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AwsVisual() {
  const flow = [
    { label: "API Gateway", Icon: Waypoints },
    { label: "Lambda", Icon: Zap },
    { label: "Bedrock", Icon: Bot },
    { label: "DynamoDB", Icon: Database },
  ];
  return (
    <div aria-hidden className="panel p-5">
      <div className="relative rounded-xl border border-dashed border-[#e9c98f] bg-white/60 p-4 pt-6">
        <span className="absolute -top-2.5 left-4 flex items-center gap-1.5 bg-subtle px-2 text-xs font-medium text-amber-ink">
          <Cloud className="size-3.5" />
          Your AWS account
        </span>
        <div className="flex flex-wrap items-center gap-y-3">
          {flow.map(({ label, Icon }, i) => (
            <div key={label} className="flex items-center">
              <span className="chip py-1.5">
                <Icon className="size-3.5 text-brand-600" />
                {label}
              </span>
              {i < flow.length - 1 && (
                <ChevronRight className="mx-0.5 size-4 text-[#a3a1b3]" />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="chip text-mute">
          <Lock className="size-3.5 text-success" />
          IAM least privilege
        </span>
        <span className="chip text-mute">
          <ScrollText className="size-3.5 text-success" />
          CloudWatch monitoring
        </span>
        <span className="chip text-mute">
          <Zap className="size-3.5 text-success" />
          Cost optimization
        </span>
      </div>
    </div>
  );
}
