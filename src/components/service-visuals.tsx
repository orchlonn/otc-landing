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

export function AgentDesignVisual() {
  const steps = ["Goal", "Plan", "Tools", "Act"];
  return (
    <div aria-hidden className="flex flex-1 flex-col justify-center rounded-2xl border border-white/[0.07] bg-night/60 p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2.5 text-sm font-medium text-white">
          <span className="grid size-7 place-items-center rounded-lg border border-white/10 bg-white/[0.05]">
            <Waypoints className="size-4 text-azure" />
          </span>
          Agent blueprint
        </span>
        <span className="chip text-mute">Draft</span>
      </div>
      <div className="flex items-center">
        {steps.map((s, i) => (
          <div key={s} className="contents">
            <span
              className={`chip ${i === 3 ? "border-azure/40 bg-azure/15 text-white" : ""}`}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <span className="h-px min-w-3 flex-1 bg-gradient-to-r from-white/25 to-white/10" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-end pr-[12%]">
        <span className="h-5 border-l border-dashed border-amber/50" />
      </div>
      <div className="flex justify-end">
        <span className="chip border-amber/35 bg-amber/10 text-amber">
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
    <div aria-hidden className="flex flex-1 flex-col justify-center rounded-2xl border border-white/[0.07] bg-night/60 p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2.5 text-sm font-medium text-white">
          <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-azure to-aqua">
            <Bot className="size-4 text-night" />
          </span>
          Invoice agent
        </span>
        <span className="chip border-aqua/30 bg-aqua/10 text-aqua">
          <span className="size-1.5 rounded-full bg-aqua" />
          Live
        </span>
      </div>
      <ul className="mt-4 space-y-2.5 text-sm text-mute">
        {rows.map((r) => (
          <li key={r} className="flex items-center gap-2.5">
            <CircleCheck className="size-4 shrink-0 text-aqua" />
            {r}
          </li>
        ))}
        <li className="flex items-center gap-2.5">
          <Zap className="size-4 shrink-0 text-azure" />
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
  const people = ["#5b8cff", "#33d6c0", "#ffb84d", "#a78bfa", "#f472b6"];
  return (
    <div aria-hidden className="flex flex-1 flex-col justify-center rounded-2xl border border-white/[0.07] bg-night/60 p-5">
      <div className="flex flex-wrap gap-2">
        {items.map(({ label, Icon }) => (
          <span key={label} className="chip">
            <Icon className="size-3.5 text-azure" />
            {label}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex -space-x-2">
          {people.map((c) => (
            <span
              key={c}
              className="size-7 rounded-full border-2 border-night"
              style={{ background: `linear-gradient(135deg, ${c}, ${c}88)` }}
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
    <div aria-hidden className="relative flex flex-1 flex-col justify-center rounded-2xl border border-white/[0.07] bg-night/60 p-5">
      <div className="flex items-end gap-3">
        <div className="flex-1 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-2.5 py-2">
            <span className="size-1.5 rounded-full bg-white/20" />
            <span className="size-1.5 rounded-full bg-white/20" />
            <span className="size-1.5 rounded-full bg-white/20" />
            <span className="ml-2 flex flex-1 items-center gap-1 rounded bg-white/[0.06] px-1.5 py-0.5 text-[0.625rem] text-mute">
              <Lock className="size-2.5 text-aqua" />
              app.yourcompany.com
            </span>
          </div>
          <div className="space-y-1.5 p-2.5">
            <span className="block h-1.5 w-3/4 rounded bg-white/10" />
            <span className="block h-1.5 w-1/2 rounded bg-white/10" />
            <span className="block h-1.5 w-2/3 rounded bg-white/10" />
          </div>
        </div>
        <div className="w-12 shrink-0 rounded-lg border border-white/10 bg-white/[0.03] p-1.5">
          <span className="mx-auto block h-1 w-4 rounded bg-white/15" />
          <span className="mt-2 block h-1.5 rounded bg-white/10" />
          <span className="mt-1 block h-1.5 w-2/3 rounded bg-white/10" />
          <span className="mt-1 block h-6 rounded bg-azure/20" />
        </div>
      </div>
      <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-aqua/40 bg-night shadow-[0_0_30px_-4px_rgba(51,214,192,0.6)]">
        <ShieldCheck className="size-6 text-aqua" />
      </span>
    </div>
  );
}

export function CustomSoftwareVisual() {
  const bars = [40, 65, 50, 80, 60, 95];
  return (
    <div aria-hidden className="flex flex-1 items-center gap-3 rounded-2xl border border-white/[0.07] bg-night/60 p-4">
      <div className="w-10 shrink-0 space-y-2 border-r border-white/[0.07] pr-3">
        <span className="block size-4 rounded bg-gradient-to-br from-azure to-aqua" />
        <span className="block h-1.5 rounded bg-white/15" />
        <span className="block h-1.5 rounded bg-white/10" />
        <span className="block h-1.5 rounded bg-white/10" />
      </div>
      <div className="flex-1">
        <div className="flex gap-2">
          <span className="flex-1 rounded-md bg-white/[0.05] p-2">
            <span className="block h-1.5 w-1/2 rounded bg-white/15" />
            <span className="mt-1.5 block h-2.5 w-3/4 rounded bg-white/30" />
          </span>
          <span className="flex-1 rounded-md bg-white/[0.05] p-2">
            <span className="block h-1.5 w-1/2 rounded bg-white/15" />
            <span className="mt-1.5 block h-2.5 w-2/3 rounded bg-aqua/50" />
          </span>
        </div>
        <div className="mt-2 flex h-14 items-end gap-1.5 rounded-md bg-white/[0.03] p-2">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-azure/50 to-aqua/80"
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
    <div aria-hidden className="flex flex-1 flex-col justify-center rounded-2xl border border-white/[0.07] bg-night/60 p-5">
      <div className="relative rounded-xl border border-dashed border-amber/30 p-4 pt-6">
        <span className="absolute -top-2.5 left-4 flex items-center gap-1.5 bg-[#0c1328] px-2 text-xs text-amber">
          <Cloud className="size-3.5" />
          Your AWS account
        </span>
        <div className="flex flex-wrap items-center gap-y-3">
          {flow.map(({ label, Icon }, i) => (
            <div key={label} className="flex items-center">
              <span className="chip py-1.5">
                <Icon className="size-3.5 text-azure" />
                {label}
              </span>
              {i < flow.length - 1 && (
                <ChevronRight className="mx-0.5 size-4 text-white/30" />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="chip text-mute">
          <Lock className="size-3.5 text-aqua" />
          IAM least privilege
        </span>
        <span className="chip text-mute">
          <ScrollText className="size-3.5 text-aqua" />
          CloudWatch monitoring
        </span>
        <span className="chip text-mute">
          <Zap className="size-3.5 text-aqua" />
          Cost optimization
        </span>
      </div>
    </div>
  );
}
