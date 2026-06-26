'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import {
  Lock,
  Shield,
  ShieldCheck,
  Cpu,
  FileCheck2,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Eye,
  EyeOff,
  KeyRound,
  GitBranch,
  Layers,
  Zap,
  Smartphone,
  Building2,
  Scale,
  Network,
  Check,
  Mail,
  Phone,
  Twitter,
} from 'lucide-react'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it Works', href: '#how' },
  { label: 'Security', href: '#security' },
  { label: 'Pricing', href: '#pricing' },
]

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0D1117]/70 border-b border-white/5">
      <div className="container mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <img src="/touchstone-logo.png" alt="Touchstone Labs" className="h-9 w-auto" />
          <span className="hidden md:flex items-center gap-2 pl-3 border-l border-white/10 font-mono text-xs text-[#F0F6FC]/60">
            <Lock className="w-3.5 h-3.5 text-emerald" />
            <span className="text-emerald font-semibold">IronLock</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-4 py-2 text-sm text-[#F0F6FC]/70 hover:text-[#F0F6FC] transition font-mono"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/" className="hidden md:inline-flex items-center gap-1.5 font-mono text-xs text-[#F0F6FC]/55 hover:text-emerald transition px-3">
            <ArrowLeft className="w-3.5 h-3.5" /> All Solutions
          </Link>
          <a href="#waitlist">
            <Button className="bg-emerald hover:bg-emerald/90 text-[#0D1117] font-mono text-xs h-9 px-4">
              Join Waitlist <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative pt-36 pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-emerald/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative container mx-auto max-w-6xl px-5">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 border border-emerald/30 rounded-full bg-emerald/5">
              <Lock className="w-3.5 h-3.5 text-emerald" />
              <span className="font-mono text-[11px] tracking-widest uppercase text-emerald">
                IronLock · Touchstone Labs
              </span>
            </div>

            <h1 className="font-mono text-5xl md:text-6xl lg:text-[68px] font-bold tracking-tight leading-[0.98]">
              The <span className="text-emerald">vault</span> for
              <br />
              enterprise AI.
            </h1>

            <p className="mt-6 text-lg text-[#F0F6FC]/65 max-w-xl leading-relaxed">
              Use ChatGPT, Claude, and Gemini at work — without leaking secrets, customer data, or IP. IronLock is the secure mobile gateway that redacts, routes, and audits every prompt before it ever reaches an LLM.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <a href="#waitlist">
                <Button className="bg-emerald hover:bg-emerald/90 text-[#0D1117] font-mono text-sm h-12 px-7 emerald-glow-sm">
                  Get Early Access
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
              <a href="#how">
                <Button
                  variant="outline"
                  className="border-[#F0F6FC]/20 bg-transparent hover:bg-white/5 hover:border-emerald/50 hover:text-emerald text-[#F0F6FC] font-mono text-sm h-12 px-7"
                >
                  See How It Works
                </Button>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/45">
              <span className="flex items-center gap-2">
                <Check className="w-3 h-3 text-emerald" /> SOC 2 ready
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-3 h-3 text-emerald" /> GDPR · DPDP
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-3 h-3 text-emerald" /> On-prem option
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-3 h-3 text-emerald" /> Zero training on data
              </span>
            </div>
          </div>

          {/* Visual mock */}
          <div className="relative">
            <PhoneMock />
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneMock() {
  const [show, setShow] = useState(false)
  const original = 'Hey GPT, summarize the Q3 contract with Acme Corp for CEO Jane Smith. Email: jane@acme.com, deal size $4.2M.'
  const redacted = 'Hey GPT, summarize the Q3 contract with [ORG] for CEO [PERSON]. Email: [EMAIL], deal size [AMOUNT].'

  return (
    <div className="relative mx-auto max-w-sm">
      {/* Glow */}
      <div className="absolute -inset-8 bg-emerald/20 blur-3xl rounded-full pointer-events-none" />

      <div className="relative rounded-[2.5rem] border-2 border-white/10 bg-gradient-to-b from-[#161B22] to-[#0D1117] p-3 shadow-2xl">
        {/* Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-2xl z-10" />

        <div className="relative rounded-[2rem] bg-[#0a0d12] overflow-hidden aspect-[9/19]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-3 pb-2 font-mono text-[10px] text-[#F0F6FC]/70">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 bg-emerald rounded-full pulse-dot" /> SECURE
            </span>
          </div>

          {/* App header */}
          <div className="px-5 pt-6 pb-4 border-b border-white/5">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-md bg-emerald/15 border border-emerald/30 flex items-center justify-center">
                <Lock className="w-3.5 h-3.5 text-emerald" />
              </div>
              <div className="font-mono text-sm font-semibold text-white">IronLock</div>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#F0F6FC]/40">
              outbound prompt · scanning
            </div>
          </div>

          {/* Chat area */}
          <div className="p-4 space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#F0F6FC]/40">
              You wrote
            </div>
            <div className="text-[11px] leading-relaxed text-[#F0F6FC]/55 bg-black/40 border border-white/10 rounded-lg p-3 line-through decoration-red-500/60">
              {original}
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="text-[10px] font-mono uppercase tracking-widest text-emerald">
                / sent to LLM
              </div>
              <button
                onClick={() => setShow(!show)}
                className="text-[10px] font-mono text-[#F0F6FC]/50 hover:text-emerald flex items-center gap-1"
              >
                {show ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                {show ? 'hide' : 'reveal'}
              </button>
            </div>
            <div className="text-[11px] leading-relaxed text-white bg-emerald/[0.06] border border-emerald/30 rounded-lg p-3">
              {show ? original : redacted}
            </div>

            <div className="pt-3 space-y-1.5">
              {[
                { k: '4 tokens', v: 'redacted' },
                { k: 'GPT-4o', v: 'routed via gateway' },
                { k: '127ms', v: 'p95 latency' },
                { k: 'audit', v: 'log signed' },
              ].map((s) => (
                <div key={s.v} className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#F0F6FC]/50">{s.v}</span>
                  <span className="text-emerald">{s.k}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const FEATURES = [
  {
    icon: Layers,
    title: 'Auto-Redaction',
    body: 'Detects and masks PII, financials, secrets, code, and internal identifiers in real time — before the prompt ever leaves the device.',
  },
  {
    icon: Network,
    title: 'Multi-LLM Routing',
    body: 'One app, every model. Route prompts to GPT-4o, Claude 4, Gemini, Llama, or your private model — by policy, latency, or cost.',
  },
  {
    icon: KeyRound,
    title: 'Prompt Vault',
    body: 'Encrypted local + cloud history. Reusable prompt templates with role-based access. Never lose the prompt that worked.',
  },
  {
    icon: FileCheck2,
    title: 'Audit Trail',
    body: 'Every prompt, response, redaction, and routing decision is cryptographically signed and exportable to your SIEM in one click.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Training',
    body: 'Enterprise contracts with every provider. Your data is never used to train models. Air-gapped private deploys available.',
  },
  {
    icon: Building2,
    title: 'Enterprise SSO',
    body: 'Okta, Azure AD, Google Workspace. SCIM provisioning. Org-wide policy and per-team controls baked in.',
  },
]

function Features() {
  return (
    <section id="features" className="relative py-24 border-t border-white/5">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald mb-3">
            [ 01 · Features ]
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight">
            Built like a vault.
            <br />
            <span className="text-[#F0F6FC]/40">Feels like a chat app.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="group p-7 border border-white/10 rounded-xl bg-[#161B22] hover:border-emerald/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-md border border-emerald/25 bg-emerald/5 flex items-center justify-center group-hover:bg-emerald/10 transition">
                  <f.icon className="w-5 h-5 text-emerald" strokeWidth={1.75} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/35">
                  / 0{i + 1}
                </span>
              </div>
              <h3 className="font-mono text-base font-semibold mb-2 tracking-tight">{f.title}</h3>
              <p className="text-[#F0F6FC]/55 text-[14px] leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  {
    n: '01',
    title: 'You type a prompt',
    body: 'Use IronLock like you use any chat app. Same speed, same UX — but every keystroke is local-first.',
    icon: Smartphone,
  },
  {
    n: '02',
    title: 'We scan & redact',
    body: 'On-device ML scrubs PII, secrets, contracts, and IP. You see exactly what got masked, before sending.',
    icon: Shield,
  },
  {
    n: '03',
    title: 'Route to the best model',
    body: 'Policy engine picks the right LLM (GPT-4o · Claude · Gemini · private). You never juggle API keys again.',
    icon: Network,
  },
  {
    n: '04',
    title: 'Audit, export, sleep',
    body: 'Every interaction is signed and stored in your tenant. Pulled into your SIEM, ready for review.',
    icon: FileCheck2,
  },
]

function HowItWorks() {
  return (
    <section id="how" className="relative py-24 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade opacity-40 pointer-events-none" />
      <div className="relative container mx-auto max-w-6xl px-5">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald mb-3">
            [ 02 · How it Works ]
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight">
            Four steps.
            <br />
            <span className="text-[#F0F6FC]/40">Zero friction.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative">
              <div className="p-6 border border-white/10 rounded-xl bg-[#161B22] h-full hover:border-emerald/30 transition-all">
                <div className="font-mono text-3xl font-bold text-emerald/80 mb-4">{s.n}</div>
                <div className="w-10 h-10 rounded-md bg-emerald/5 border border-emerald/20 flex items-center justify-center mb-4">
                  <s.icon className="w-4 h-4 text-emerald" strokeWidth={1.75} />
                </div>
                <h3 className="font-mono text-base font-semibold mb-2">{s.title}</h3>
                <p className="text-[#F0F6FC]/55 text-[13px] leading-relaxed">{s.body}</p>
              </div>
              {i < STEPS.length - 1 && (
                <ChevronRight className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 w-5 h-5 text-emerald/50 z-10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const SECURITY_PILLARS = [
  {
    icon: Cpu,
    title: 'On-Device First',
    body: 'Redaction runs locally on the phone. Plaintext never touches our servers — or anyone else\'s.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero-Knowledge Storage',
    body: 'Prompt vault is end-to-end encrypted with keys derived from your SSO. We literally cannot read your data.',
  },
  {
    icon: Scale,
    title: 'Compliance Out of the Box',
    body: 'SOC 2 Type II ready. GDPR, HIPAA, India DPDP, EU AI Act controls pre-mapped. DPAs available on request.',
  },
  {
    icon: GitBranch,
    title: 'Private Deployments',
    body: 'Self-host the gateway in your VPC. Bring your own model endpoints. We never see the traffic.',
  },
]

function Security() {
  return (
    <section id="security" className="relative py-24 border-t border-white/5">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald mb-3">
              [ 03 · Security ]
            </div>
            <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Security is the <span className="text-emerald">product.</span>
            </h2>
            <p className="mt-6 text-[#F0F6FC]/60 leading-relaxed text-[15px]">
              IronLock was built by engineers who have shipped financial and healthcare-grade systems. Every layer is designed to assume the network is hostile and the LLM cannot be trusted with your secrets.
            </p>
            <div className="mt-8 p-5 border border-emerald/25 rounded-xl bg-emerald/[0.03]">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-2">
                // promise
              </div>
              <p className="text-[#F0F6FC]/80 text-[15px] leading-relaxed">
                Your prompts. Your data. Your audit trail. <span className="text-emerald font-semibold">Always.</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {SECURITY_PILLARS.map((p) => (
              <div
                key={p.title}
                className="p-6 border border-white/10 rounded-xl bg-[#161B22] hover:border-emerald/30 transition-all"
              >
                <div className="w-10 h-10 rounded-md bg-emerald/5 border border-emerald/20 flex items-center justify-center mb-4">
                  <p.icon className="w-4 h-4 text-emerald" strokeWidth={1.75} />
                </div>
                <h3 className="font-mono text-sm font-semibold mb-2 tracking-tight">{p.title}</h3>
                <p className="text-[#F0F6FC]/55 text-[13px] leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const PLANS = [
  {
    name: 'Team',
    tag: 'starter',
    price: '$29',
    unit: 'seat / month',
    cta: 'Start free trial',
    highlight: false,
    features: [
      'Up to 25 seats',
      'GPT-4o · Claude · Gemini',
      'Auto-redaction (15 PII classes)',
      'Prompt vault · 1k entries',
      'Cloud audit log · 30 days',
    ],
  },
  {
    name: 'Business',
    tag: 'most popular',
    price: '$69',
    unit: 'seat / month',
    cta: 'Get a quote',
    highlight: true,
    features: [
      'Unlimited seats',
      'All Team features',
      'Custom redaction policies',
      'SSO · SCIM · audit export',
      'Priority support · 99.9% SLA',
    ],
  },
  {
    name: 'Enterprise',
    tag: 'on-prem',
    price: 'Custom',
    unit: 'annual contract',
    cta: 'Talk to sales',
    highlight: false,
    features: [
      'Self-hosted gateway in your VPC',
      'Bring your own models',
      'Air-gapped deployment',
      'Dedicated solutions engineer',
      'Custom SLAs · SOC 2 reports',
    ],
  },
]

function Pricing() {
  return (
    <section id="pricing" className="relative py-24 border-t border-white/5">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald mb-3">
            [ 04 · Pricing ]
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight">
            Simple, transparent,
            <br />
            <span className="text-[#F0F6FC]/40">scales with you.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`relative p-7 rounded-xl border transition-all ${
                p.highlight
                  ? 'border-emerald/40 bg-gradient-to-b from-emerald/[0.05] to-transparent emerald-glow'
                  : 'border-white/10 bg-[#161B22] hover:border-emerald/25'
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-emerald text-[#0D1117] font-mono text-[10px] uppercase tracking-widest rounded-full">
                  {p.tag}
                </div>
              )}

              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#F0F6FC]/45 mb-2">
                {!p.highlight && p.tag}{p.highlight && '\u00a0'}
              </div>
              <h3 className="font-mono text-2xl font-bold tracking-tight mb-1">{p.name}</h3>

              <div className="mt-6 mb-7">
                <span className="font-mono text-4xl font-bold text-emerald">{p.price}</span>
                <span className="ml-2 font-mono text-xs uppercase tracking-widest text-[#F0F6FC]/45">
                  {p.unit}
                </span>
              </div>

              <ul className="space-y-2.5 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[14px]">
                    <Check className="w-4 h-4 text-emerald mt-0.5 shrink-0" />
                    <span className="text-[#F0F6FC]/75">{f}</span>
                  </li>
                ))}
              </ul>

              <a href="#waitlist" className="block">
                <Button
                  className={
                    p.highlight
                      ? 'w-full bg-emerald hover:bg-emerald/90 text-[#0D1117] font-mono text-sm h-11'
                      : 'w-full bg-transparent border border-white/15 hover:border-emerald/50 hover:bg-emerald/[0.04] hover:text-emerald text-[#F0F6FC] font-mono text-sm h-11'
                  }
                >
                  {p.cta} <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Waitlist() {
  const [form, setForm] = useState({ email: '', company: '', seats: '' })
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.email) {
      toast.error('Email is required')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.company || 'IronLock Waitlist',
          email: form.email,
          company: form.company,
          challenge: 'IronLock waitlist',
          message: form.seats ? `Estimated seats: ${form.seats}` : '',
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed')
      toast.success('You\'re on the list. We\'ll reach out shortly.')
      setDone(true)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="waitlist" className="relative py-24 border-t border-white/5 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative container mx-auto max-w-3xl px-5 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 border border-emerald/30 rounded-full bg-emerald/5">
          <Sparkles className="w-3.5 h-3.5 text-emerald" />
          <span className="font-mono text-[11px] tracking-widest uppercase text-emerald">
            Now in private beta
          </span>
        </div>
        <h2 className="font-mono text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
          Be early. <br className="md:hidden" />
          <span className="text-emerald">Be secure.</span>
        </h2>
        <p className="mt-5 text-[#F0F6FC]/65 text-lg max-w-xl mx-auto">
          Join the waitlist. Teams onboarded this quarter get founder pricing locked in for life.
        </p>

        {done ? (
          <div className="mt-10 p-8 border border-emerald/40 rounded-xl bg-emerald/[0.04] emerald-glow-sm">
            <ShieldCheck className="w-8 h-8 text-emerald mx-auto mb-3" />
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-2">
              // confirmed
            </div>
            <h3 className="font-mono text-xl font-bold mb-2">You&apos;re on the list.</h3>
            <p className="text-[#F0F6FC]/60 text-sm">
              We&apos;ll email <span className="text-emerald">{form.email}</span> with onboarding details within 24 hours.
            </p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-10 max-w-xl mx-auto p-2 border border-white/10 rounded-xl bg-[#161B22] flex flex-col sm:flex-row gap-2"
          >
            <Input
              type="email"
              placeholder="you@company.com"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="flex-1 bg-transparent border-0 h-11 font-mono text-sm focus-visible:ring-0"
            />
            <Button
              type="submit"
              disabled={loading}
              className="bg-emerald hover:bg-emerald/90 text-[#0D1117] font-mono text-sm h-11 px-6"
            >
              {loading ? 'Joining...' : (<>Join Waitlist <ArrowRight className="w-3.5 h-3.5 ml-2" /></>)}
            </Button>
          </form>
        )}

        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/35">
          // No spam · Unsubscribe anytime · We never sell your data
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-14 pb-8">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-white/5">
          <div>
            <Link href="/" className="inline-block mb-4">
              <img src="/touchstone-logo.png" alt="Touchstone Labs" className="h-10 w-auto" />
            </Link>
            <p className="text-[#F0F6FC]/55 text-sm leading-relaxed max-w-xs">
              IronLock is a product of Touchstone Labs — enterprise AI you can verify, audit, and trust.
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-4">
              // ironlock
            </div>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-mono text-sm text-[#F0F6FC]/70 hover:text-emerald transition">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/" className="font-mono text-sm text-[#F0F6FC]/70 hover:text-emerald transition">
                  ← All Solutions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-4">
              // direct_line
            </div>
            <ul className="space-y-2.5">
              <li>
                <a href="mailto:touchstonelabs1@gmail.com" className="inline-flex items-center gap-2 font-mono text-sm text-[#F0F6FC]/80 hover:text-emerald transition break-all">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  touchstonelabs1@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919870890131" className="inline-flex items-center gap-2 font-mono text-sm text-[#F0F6FC]/80 hover:text-emerald transition">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  +91 98708 90131
                </a>
              </li>
              <li>
                <a href="https://x.com/MdSam464" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-sm text-[#F0F6FC]/80 hover:text-emerald transition">
                  <Twitter className="w-3.5 h-3.5 shrink-0" />
                  @MdSam464
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <span className="font-mono text-xs text-[#F0F6FC]/50">
            © {new Date().getFullYear()} Touchstone Labs — IronLock™ All rights reserved
          </span>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[#F0F6FC]/40">
            <span className="w-1.5 h-1.5 bg-emerald rounded-full pulse-dot" /> Beta · Live
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function IronLockPage() {
  return (
    <main className="min-h-screen bg-[#0D1117] text-[#F0F6FC]">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Security />
      <Pricing />
      <Waitlist />
      <Footer />
    </main>
  )
}
