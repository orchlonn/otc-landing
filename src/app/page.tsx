import {
  Bot,
  CircleCheck,
  Cloud,
  KeyRound,
  Lock,
  Mail,
  ScrollText,
  ShieldCheck,
  UserCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { AgentShowcase } from "@/components/agent-showcase";
import { HeroVisual } from "@/components/hero-visual";
import { Logo } from "@/components/logo";
import { SiteHeader } from "@/components/site-header";
import {
  AgentBuildVisual,
  AgentDesignVisual,
  AwsVisual,
  CustomSoftwareVisual,
  EnablementVisual,
  SecureAppsVisual,
} from "@/components/service-visuals";
import { CONTACT_EMAIL, NAV_LINKS } from "@/lib/site";

const why: { title: string; text: string; Icon: LucideIcon }[] = [
  {
    title: "Strategy to production, one team",
    text: "The people who shape your AI plan are the engineers who build it, so nothing gets lost in handover.",
    Icon: Workflow,
  },
  {
    title: "Security built in from day one",
    text: "Threat modelling, access controls and audit trails are part of every project, not an add-on at the end.",
    Icon: ShieldCheck,
  },
  {
    title: "Designed for AWS",
    text: "We build in your own AWS account, so everything is scalable, cost-aware and yours to run.",
    Icon: Cloud,
  },
];

type Service = {
  title: string;
  kind: "Consulting" | "Engineering";
  text: string;
  Visual: () => React.JSX.Element;
  span: string;
};

const services: Service[] = [
  {
    title: "Agentic AI consulting",
    kind: "Consulting",
    text: "Find the processes where agents pay off, choose the right models and tools, and design agents with clear guardrails and human checkpoints.",
    Visual: AgentDesignVisual,
    span: "lg:col-span-3",
  },
  {
    title: "AI agent development",
    kind: "Engineering",
    text: "We build production AI agents end to end: connections to your systems, approval flows, testing, monitoring and support.",
    Visual: AgentBuildVisual,
    span: "lg:col-span-3",
  },
  {
    title: "AI enablement",
    kind: "Consulting",
    text: "Roll out AI across your company with usage policies, hands-on training and internal assistants your teams actually use.",
    Visual: EnablementVisual,
    span: "lg:col-span-2",
  },
  {
    title: "Secure web and mobile software",
    kind: "Consulting",
    text: "Architecture and code reviews, threat modelling and security testing for apps that handle sensitive data.",
    Visual: SecureAppsVisual,
    span: "lg:col-span-2",
  },
  {
    title: "Custom software",
    kind: "Engineering",
    text: "Web apps, mobile apps, internal tools and APIs designed around the way your business works.",
    Visual: CustomSoftwareVisual,
    span: "lg:col-span-2",
  },
];

const steps = [
  {
    title: "Discover",
    text: "We map your processes with the people who run them and find where AI will pay off first.",
    output: "A prioritized list of AI opportunities",
  },
  {
    title: "Design",
    text: "We design the agent or application, its security model and how it connects to your systems.",
    output: "Architecture, plan and cost estimate",
  },
  {
    title: "Build and pilot",
    text: "We build it and test it on your real data alongside your team before anything goes live.",
    output: "A working pilot with measured results",
  },
  {
    title: "Launch and scale",
    text: "We deploy on AWS with monitoring, train your team and extend to the next processes.",
    output: "A production system your team can run",
  },
];

const guardrails: { title: string; text: string; Icon: LucideIcon }[] = [
  {
    title: "Your data stays in your AWS account",
    text: "Agents and data run in your own cloud environment, not on a third-party platform.",
    Icon: Cloud,
  },
  {
    title: "Least-privilege access",
    text: "Each agent gets only the permissions its job needs, reviewed before launch.",
    Icon: KeyRound,
  },
  {
    title: "People approve risky actions",
    text: "Payments, deletions and messages to customers wait for someone on your team to sign off.",
    Icon: UserCheck,
  },
  {
    title: "A full audit trail",
    text: "Every action is logged with what happened, when and why.",
    Icon: ScrollText,
  },
  {
    title: "Encrypted end to end",
    text: "Data is encrypted in transit and at rest across everything we build.",
    Icon: Lock,
  },
  {
    title: "Tested before release",
    text: "Web and mobile apps are checked against the OWASP Top 10 before they go live.",
    Icon: ShieldCheck,
  },
];

const audit = [
  { time: "10:42:07", who: "agent", text: "Read invoice INV-20417 from the accounts inbox" },
  { time: "10:42:09", who: "agent", text: "Matched it to purchase order PO-8812" },
  { time: "10:42:11", who: "agent", text: "Flagged a 4.8% price difference and requested approval" },
  { time: "10:47:30", who: "person", text: "Maria K. approved the price difference" },
  { time: "10:47:31", who: "agent", text: "Posted the invoice to the ERP" },
] as const;

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative isolate overflow-x-clip">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-[40rem] w-[64rem] -translate-x-1/2 rounded-full bg-violet/[0.08] blur-[130px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-40 -right-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-lilac/[0.1] blur-[120px]"
          />
          <div className="wrap grid items-center gap-16 pt-14 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12 lg:pt-24 lg:pb-28">
            <div>
              <h1 className="display ink-gradient max-w-[13ch] text-[clamp(2.75rem,5.8vw,4.6rem)]">
                Put AI agents to work across your business
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-mute sm:text-xl sm:leading-relaxed">
                OTC is a consultancy for agentic AI. We help you decide where AI
                fits, then design, build and secure the agents, apps and AWS
                infrastructure that automate your processes end to end.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-primary">
                  Book a consultation
                </a>
                <a href="#services" className="btn btn-ghost">
                  Explore services
                </a>
              </div>
            </div>
            <HeroVisual />
          </div>
        </section>

        {/* Why OTC */}
        <section aria-labelledby="why-title" className="wrap">
          <h2 id="why-title" className="sr-only">
            Why OTC
          </h2>
          <div className="card grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {why.map(({ title, text, Icon }) => (
              <div key={title} className="p-6 sm:p-8">
                <span className="grid size-11 place-items-center rounded-xl border border-[#e2d9ff] bg-[#f3efff]">
                  <Icon className="size-5 text-violet-ink" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-mute">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" aria-labelledby="services-title" className="wrap py-24 lg:py-32">
          <SectionIntro
            id="services-title"
            title="From AI strategy to software in production"
            text="Consulting when you need a plan, engineering when you need it built, or both from the same team."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {services.map((s) => (
              <article key={s.title} className={`card flex flex-col p-6 sm:p-7 ${s.span}`}>
                <KindTag kind={s.kind} />
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-mute">{s.text}</p>
                <div className="flex flex-1 flex-col pt-7">
                  <s.Visual />
                </div>
              </article>
            ))}

            <article className="card grid gap-8 p-6 sm:p-7 md:col-span-2 lg:col-span-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center lg:gap-12 lg:p-9">
              <div>
                <KindTag kind="Consulting" />
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink lg:text-2xl">
                  AWS consulting
                </h3>
                <p className="mt-2 max-w-lg text-[0.9375rem] leading-relaxed text-mute">
                  Architecture, migration, security baselines and cost
                  optimization on AWS, including generative AI with Amazon
                  Bedrock. We set up the foundation your agents and apps run on.
                </p>
              </div>
              <AwsVisual />
            </article>
          </div>
        </section>

        {/* Agents in action */}
        <section
          id="agents"
          aria-labelledby="agents-title"
          className="relative isolate border-y border-line bg-subtle py-24 lg:py-32"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/3 right-0 -z-10 h-96 w-96 rounded-full bg-lilac/10 blur-[120px]"
          />
          <div className="wrap">
            <SectionIntro
              id="agents-title"
              title="See an AI agent at work"
              text="Pick a team to watch an agent handle a real process from start to finish. It pauses for a person whenever a decision matters."
            />
            <div className="mt-14">
              <AgentShowcase />
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" aria-labelledby="process-title" className="wrap py-24 lg:py-32">
          <SectionIntro
            id="process-title"
            title="How we work"
            text="A clear path from the first conversation to agents running in production. Start small, prove the value, then scale."
          />
          <ol className="relative mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span
              aria-hidden
              className="absolute top-6 right-0 left-6 hidden h-px bg-gradient-to-r from-violet/60 via-lilac/40 to-transparent lg:block"
            />
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative grid size-12 place-items-center rounded-full border border-[#ddd3ff] bg-white text-lg font-semibold text-violet-ink shadow-[0_0_0_8px_#fff,0_10px_24px_-12px_rgba(98,70,234,0.45)]">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">{s.text}</p>
                <p className="mt-4 flex items-start gap-2 text-sm text-ink">
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" />
                  {s.output}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Security */}
        <section
          id="security"
          aria-labelledby="security-title"
          className="relative isolate border-y border-line bg-subtle py-24 lg:py-32"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 -z-10 h-96 w-96 rounded-full bg-violet/10 blur-[120px]"
          />
          <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <h2
                id="security-title"
                className="heading ink-gradient text-[clamp(2rem,4vw,3rem)]"
              >
                Secure by design
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-mute">
                AI agents act on real systems and real data. Security is part of
                every project from the first workshop, not something added at
                the end.
              </p>
              <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {guardrails.map(({ title, text, Icon }) => (
                  <li key={title} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-white shadow-sm">
                      <Icon className="size-[1.125rem] text-violet-ink" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink">{title}</h3>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-mute">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <AuditLog />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="wrap py-24 lg:py-32">
          <div className="relative isolate overflow-hidden rounded-[2rem] on-brand bg-gradient-to-br from-[#4f35c9] via-[#6246ea] to-[#8b3ff0] px-6 py-16 text-center shadow-[0_30px_80px_-30px_rgba(98,70,234,0.7)] sm:px-12 lg:py-24">
            <div aria-hidden className="bg-grid-invert absolute inset-0 -z-10" />
            <div
              aria-hidden
              className="absolute -top-40 left-1/2 -z-10 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#e879f9]/35 blur-[110px]"
            />
            <h2
              id="contact-title"
              className="heading mx-auto max-w-3xl text-[clamp(2.1rem,4.6vw,3.6rem)] text-white"
            >
              Let’s find your first AI agent
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#f3f0ff]">
              Tell us about a process that slows your team down. We’ll show you
              what an agent could do and what it would take to build it.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Consultation%20request`}
                className="btn btn-light"
              >
                <Mail className="size-[1.125rem]" />
                Book a consultation
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-outline-light">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-subtle">
        <div className="wrap grid gap-12 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-mute">
              Agentic AI, secure software and AWS consulting. We help companies
              plan, build and run AI agents safely.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="text-sm font-semibold text-ink">Services</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-mute">
                {[...services.map((s) => s.title), "AWS consulting"].map((t) => (
                  <li key={t}>
                    <a href="#services" className="transition-colors hover:text-ink">
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-ink">Company</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-mute">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition-colors hover:text-ink">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-ink">Contact</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-mute">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-ink">
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-ink">
                    Book a consultation
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="wrap">
          <p className="border-t border-line py-6 text-sm text-faint">
            © 2026 OTC. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

function SectionIntro({ id, title, text }: { id: string; title: string; text: string }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-12">
      <h2 id={id} className="heading ink-gradient max-w-xl text-[clamp(2rem,4vw,3rem)]">
        {title}
      </h2>
      <p className="max-w-xl text-lg leading-relaxed text-mute lg:justify-self-end">{text}</p>
    </div>
  );
}

function KindTag({ kind }: { kind: Service["kind"] }) {
  return kind === "Consulting" ? (
    <span className="chip self-start border-[#d9ceff] bg-[#f3efff] text-violet-ink">Consulting</span>
  ) : (
    <span className="chip self-start border-[#f3c6ee] bg-[#fdf0fb] text-[#a3168f]">Engineering</span>
  );
}

function AuditLog() {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <p className="flex items-center gap-2.5 font-semibold text-ink">
          <ScrollText className="size-5 text-violet-ink" />
          Audit trail
        </p>
        <span className="chip text-mute">Invoice INV-20417</span>
      </div>
      <ol className="relative px-5 py-5 sm:px-6">
        <span aria-hidden className="absolute top-8 bottom-8 left-[2.4rem] w-px bg-line sm:left-[2.65rem]" />
        {audit.map((e) => (
          <li key={e.time} className="relative flex gap-4 py-2.5">
            <span
              className={`relative grid size-8 shrink-0 place-items-center rounded-full border ${
                e.who === "person"
                  ? "border-[#f3dfb8] bg-[#fff6e6] text-amber-ink"
                  : "border-[#e2d9ff] bg-[#f3efff] text-violet-ink"
              }`}
            >
              {e.who === "person" ? <UserCheck className="size-4" /> : <Bot className="size-4" />}
              <span className="sr-only">{e.who === "person" ? "Person:" : "Agent:"}</span>
            </span>
            <div className="min-w-0 pt-1">
              <p className={`text-[0.9375rem] leading-snug ${e.who === "person" ? "text-amber-ink" : "text-ink"}`}>
                {e.text}
              </p>
              <p className="mt-0.5 text-[0.8125rem] text-faint tabular-nums">{e.time}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="flex items-center gap-2 border-t border-line bg-subtle px-5 py-4 text-sm text-mute sm:px-6">
        <Lock className="size-4 text-violet-ink" />
        Stored in your AWS account, kept for as long as you need.
      </p>
    </div>
  );
}
