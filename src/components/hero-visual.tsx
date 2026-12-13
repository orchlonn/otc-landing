import {
  Bot,
  Boxes,
  CircleCheck,
  Cloud,
  Database,
  FileText,
  Mail,
  MessageSquare,
  Users,
  type LucideIcon,
} from "lucide-react";

const W = 560;
const H = 520;
const CX = 280;
const CY = 282;

type Node = {
  id: string;
  label: string;
  Icon: LucideIcon;
  x: number;
  y: number;
  /** "in": data flows from the system to the agent; "out": the agent acts on it. */
  flow: "in" | "out";
  dur: number;
  wait: number;
};

const NODES: Node[] = [
  { id: "email", label: "Email", Icon: Mail, x: 112, y: 154, flow: "in", dur: 3.6, wait: 0.1 },
  { id: "chat", label: "Chat", Icon: MessageSquare, x: 280, y: 124, flow: "in", dur: 3.2, wait: 0.35 },
  { id: "crm", label: "CRM", Icon: Users, x: 448, y: 154, flow: "out", dur: 3.4, wait: 0.2 },
  { id: "docs", label: "Documents", Icon: FileText, x: 104, y: 356, flow: "in", dur: 3.9, wait: 0.5 },
  { id: "erp", label: "ERP", Icon: Boxes, x: 456, y: 356, flow: "out", dur: 3.5, wait: 0.3 },
  { id: "db", label: "Database", Icon: Database, x: 280, y: 448, flow: "out", dur: 3.1, wait: 0.45 },
];

const pos = (x: number, y: number) => ({
  left: `${(x / W) * 100}%`,
  top: `${(y / H) * 100}%`,
});

function pathFor(n: Node) {
  if (n.x === CX) return `M ${CX} ${CY} L ${n.x} ${n.y}`;
  return `M ${CX} ${CY} C ${(CX + n.x) / 2} ${CY}, ${n.x} ${(CY + n.y) / 2}, ${n.x} ${n.y}`;
}

const cardShadow = "shadow-[0_1px_2px_rgba(24,22,31,0.05),0_16px_36px_-14px_rgba(24,22,31,0.2)]";

export function HeroVisual() {
  return (
    <div
      role="img"
      aria-label="Diagram of an AI agent running inside your AWS account. It reads from email, chat and documents, updates your CRM, ERP and database, and asks a person to approve a refund."
      className="@container relative mx-auto w-full max-w-[560px]"
    >
      {/* Soft color wash behind the diagram */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 size-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/15 blur-[90px]" />
        <div className="absolute right-[2%] bottom-[8%] size-[42%] rounded-full bg-lilac/20 blur-[80px]" />
      </div>

      <div className="relative aspect-[560/520] w-full text-[max(9.5px,2.4cqw)]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden
        >
          <defs>
            <linearGradient id="hv-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7c5cff" />
              <stop offset="1" stopColor="#c084fc" />
            </linearGradient>
            {/* User-space units: a bounding-box gradient vanishes on straight vertical lines. */}
            <linearGradient
              id="hv-line"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="100"
              x2="0"
              y2="470"
            >
              <stop offset="0" stopColor="#9d86ff" stopOpacity="0.85" />
              <stop offset="1" stopColor="#cf8dfc" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* The client's own AWS account: everything runs inside it. */}
          <rect
            x="14"
            y="60"
            width="532"
            height="438"
            rx="30"
            fill="rgb(255 255 255 / 0.55)"
            stroke="#d6d4e0"
            strokeDasharray="5 7"
          />

          {NODES.map((n) => (
            <path
              key={n.id}
              id={`hv-path-${n.id}`}
              d={pathFor(n)}
              fill="none"
              stroke="url(#hv-line)"
              strokeWidth="1.5"
            />
          ))}

          <circle cx={CX} cy={CY} r="96" fill="none" stroke="#e8e6f0" />
          <g className="motion-only">
            <circle
              cx={CX}
              cy={CY}
              r="74"
              fill="none"
              stroke="url(#hv-ring)"
              strokeWidth="1.6"
              strokeDasharray="3 9"
              strokeLinecap="round"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 ${CX} ${CY}`}
                to={`360 ${CX} ${CY}`}
                dur="30s"
                repeatCount="indefinite"
              />
            </circle>

            {NODES.map((n) => (
              <circle
                key={n.id}
                r="5"
                fill={n.flow === "in" ? "#b45cf6" : "#6246ea"}
                stroke="#ffffff"
                strokeWidth="1.5"
                style={{
                  filter: `drop-shadow(0 0 5px ${n.flow === "in" ? "rgb(192 132 252 / 0.85)" : "rgb(124 92 255 / 0.85)"})`,
                }}
              >
                <animateMotion
                  dur={`${n.dur}s`}
                  repeatCount="indefinite"
                  calcMode="linear"
                  keyTimes={`0;${n.wait};1`}
                  keyPoints={n.flow === "in" ? "1;1;0" : "0;0;1"}
                >
                  <mpath href={`#hv-path-${n.id}`} />
                </animateMotion>
              </circle>
            ))}
          </g>
        </svg>

        {/* Boundary label */}
        <div
          className="absolute -translate-y-1/2"
          style={{ left: `${(40 / W) * 100}%`, top: `${(60 / H) * 100}%` }}
        >
          <span className="flex items-center gap-[0.45em] rounded-full border border-line bg-white px-[0.8em] py-[0.35em] text-[0.92em] font-medium text-mute shadow-sm">
            <Cloud className="size-[1.15em] text-amber-ink" />
            Your AWS account
          </span>
        </div>

        {/* Systems the agent works with */}
        {NODES.map(({ id, label, Icon, x, y }) => (
          <div
            key={id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={pos(x, y)}
          >
            <span
              className={`flex items-center gap-[0.55em] rounded-full border border-line bg-white py-[0.42em] pr-[0.95em] pl-[0.45em] text-[1em] font-medium whitespace-nowrap text-ink ${cardShadow}`}
            >
              <span className="grid size-[1.9em] place-items-center rounded-full bg-[#f3efff]">
                <Icon className="size-[1.05em] text-violet-ink" />
              </span>
              {label}
            </span>
          </div>
        ))}

        {/* The agent */}
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={pos(CX, CY)}>
          <div className="flex w-[9.6em] flex-col items-center rounded-[1.6em] border border-[#e2dcf5] bg-white px-[1em] pt-[1.1em] pb-[0.95em] shadow-[0_24px_60px_-20px_rgba(98,70,234,0.5)]">
            <span className="grid size-[3.3em] place-items-center rounded-[1em] bg-gradient-to-br from-violet to-lilac">
              <Bot className="size-[1.8em] text-night" />
            </span>
            <span className="mt-[0.6em] text-[1.08em] font-semibold text-ink">AI agent</span>
            <span className="mt-[0.2em] flex items-center gap-[0.4em] text-[0.88em] font-medium text-success">
              <span className="relative flex size-[0.5em]">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald opacity-70" />
                <span className="relative inline-flex size-full rounded-full bg-emerald" />
              </span>
              Running
            </span>
          </div>
        </div>

        {/* A finished task */}
        <div className="absolute top-[1%] right-[-2%] w-[19em] @max-[400px]:hidden">
          <div
            className={`flex items-start gap-[0.7em] rounded-[1em] border border-line bg-white p-[0.85em] ${cardShadow}`}
          >
            <CircleCheck className="mt-[0.05em] size-[1.35em] shrink-0 text-success" />
            <span className="leading-[1.3]">
              <span className="block text-[0.98em] font-medium text-ink">
                Invoice matched to PO-8812
              </span>
              <span className="block text-[0.85em] text-mute">Finance agent, just now</span>
            </span>
          </div>
        </div>

        {/* A person stays in control */}
        <div className="absolute bottom-[-3%] left-[-3%] w-[17.5em] @max-[400px]:hidden">
          <div className={`rounded-[1em] border border-[#f3dfb8] bg-white p-[0.9em] ${cardShadow}`}>
            <span className="flex items-center gap-[0.5em] text-[0.88em] font-semibold text-amber-ink">
              <span className="size-[0.5em] rounded-full bg-amber" />
              Approval needed
            </span>
            <span className="mt-[0.35em] block text-[0.98em] leading-[1.3] text-ink">
              Refund of $640 on order #58213
            </span>
            <span className="mt-[0.7em] flex gap-[0.5em] text-[0.85em] font-semibold">
              <span className="rounded-full bg-amber px-[0.9em] py-[0.3em] text-night">Approve</span>
              <span className="rounded-full border border-line px-[0.9em] py-[0.3em] text-ink">
                Review
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
