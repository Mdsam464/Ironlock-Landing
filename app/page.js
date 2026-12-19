'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import {
  Shield,
  Lock,
  GitBranch,
  Eye,
  Cpu,
  ShieldCheck,
  FileCheck2,
  ArrowRight,
  Terminal,
  ChevronRight,
  Sparkles,
  Mail,
  Phone,
  Twitter,
  Clapperboard,
  Play,
  Film,
  Palette,
  Wand2,
} from 'lucide-react'

const NAV_LINKS = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Studios', href: '#studios' },
  { label: 'Security', href: '#security' },
  { label: 'Contact', href: '#contact' },
]

const CHALLENGES = [
  'Deepfake & media authentication',
  'Securing internal LLM deployments',
  'Regulatory & audit compliance',
  'Building a custom AI mobile app',
  'Data privacy & air-gapped AI',
  'Other',
]

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0D1117]/70 border-b border-white/5">
      <div className="container mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center group">
          <img
            src="/touchstone-logo.png"
            alt="Touchstone Labs"
            className="h-10 w-auto group-hover:scale-105 transition-transform"
          />
        </a>
        <nav className="hidden md:flex items-center gap-1">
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
        <a href="#contact">
          <Button className="bg-emerald hover:bg-emerald/90 text-[#0D1117] font-mono text-xs h-9 px-4">
            Get in Touch <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </Button>
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative container mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 border border-emerald/30 rounded-full bg-emerald/5">
            <span className="w-1.5 h-1.5 bg-emerald rounded-full pulse-dot" />
            <span className="font-mono text-[11px] tracking-widest uppercase text-emerald">
              Enterprise AI · Mobile · Verified
            </span>
          </div>

          <h1 className="font-mono text-5xl md:text-7xl lg:text-[88px] font-bold tracking-tighter leading-[0.95] max-w-5xl">
            Certainty in the
            <br />
            Age of <span className="text-emerald">Intelligence.</span>
          </h1>

          <p className="mt-7 text-lg md:text-xl text-[#F0F6FC]/60 max-w-2xl leading-relaxed">
            We build the apps that power the next era of AI.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center gap-3">
            <a href="#solutions">
              <Button className="bg-emerald hover:bg-emerald/90 text-[#0D1117] font-mono text-sm h-12 px-7 emerald-glow-sm">
                Explore Our Solutions
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
            <a href="#contact">
              <Button
                variant="outline"
                className="border-[#F0F6FC]/20 bg-transparent hover:bg-white/5 hover:border-emerald/50 hover:text-emerald text-[#F0F6FC] font-mono text-sm h-12 px-7"
              >
                Request Technical Audit
              </Button>
            </a>
          </div>

          <div className="mt-20 grid grid-cols-3 gap-8 md:gap-16 font-mono">
            {[
              { k: '99.97%', v: 'detection accuracy' },
              { k: '< 200ms', v: 'p95 inference' },
              { k: 'SOC 2', v: 'type II ready' },
            ].map((s) => (
              <div key={s.v} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-emerald tracking-tight">{s.k}</div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-[#F0F6FC]/40 mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SolutionCard({ tag, title, subtitle, description, items, icon: Icon, featured }) {
  return (
    <div
      className={`group relative rounded-xl border ${
        featured ? 'border-emerald/30 bg-gradient-to-br from-emerald/[0.04] to-transparent emerald-glow' : 'border-white/10 bg-[#161B22]'
      } p-8 md:p-10 transition-all hover:border-emerald/40 hover:-translate-y-0.5 scan-line`}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="w-12 h-12 rounded-lg border border-emerald/30 bg-emerald/5 flex items-center justify-center">
          <Icon className="w-5 h-5 text-emerald" strokeWidth={1.75} />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/40">{tag}</span>
      </div>

      <h3 className="font-mono text-2xl md:text-3xl font-bold tracking-tight">{title}</h3>
      {subtitle && (
        <p className="mt-1 font-mono text-xs uppercase tracking-widest text-emerald/80">{subtitle}</p>
      )}
      <p className="mt-4 text-[#F0F6FC]/65 leading-relaxed text-[15px]">{description}</p>

      {items && (
        <div className="mt-7 space-y-2">
          {items.map((it) => {
            const inner = (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-emerald rounded-full" />
                  <span className="font-mono text-sm font-medium">{it.name}</span>
                  {it.href && (
                    <span className="font-mono text-[9px] uppercase tracking-widest text-emerald border border-emerald/30 rounded-sm px-1.5 py-0.5 ml-1">
                      view
                    </span>
                  )}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#F0F6FC]/40">
                  {it.tag}
                </span>
              </>
            )
            return it.href ? (
              <a
                key={it.name}
                href={it.href}
                className="flex items-center justify-between p-3.5 border border-white/10 rounded-lg bg-black/30 hover:border-emerald/50 hover:bg-emerald/[0.04] transition cursor-pointer"
              >
                {inner}
              </a>
            ) : (
              <div
                key={it.name}
                className="flex items-center justify-between p-3.5 border border-white/10 rounded-lg bg-black/30 hover:border-emerald/30 transition"
              >
                {inner}
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-8 flex items-center gap-2 font-mono text-xs text-[#F0F6FC]/50 group-hover:text-emerald transition cursor-pointer">
        Learn more <ChevronRight className="w-3.5 h-3.5" />
      </div>
    </div>
  )
}

function Solutions() {
  return (
    <section id="solutions" className="relative py-28 border-t border-white/5">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald mb-3">
              [ 01 · Solutions ]
            </div>
            <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">
              Three pillars.
              <br />
              <span className="text-[#F0F6FC]/40">Built for what matters.</span>
            </h2>
          </div>
          <p className="text-[#F0F6FC]/55 max-w-sm text-[15px]">
            Mobile-first, enterprise-grade AI products engineered for verifiability, performance, and trust.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SolutionCard
            tag="// suite"
            title="AI Wrappers"
            subtitle="IRONLOCK · BRIDGE"
            icon={Lock}
            description="A hardened mobile layer on top of the world's most capable LLMs. Policy-aware routing, redaction, and verification — without sacrificing speed."
            items={[
              { name: 'IronLock', tag: 'secure inference', href: '/ironlock' },
              { name: 'Bridge', tag: 'workflow orchestration' },
            ]}
          />
          <SolutionCard
            tag="// platform"
            title="Sentinel Vision"
            icon={Eye}
            featured
            description="Forensic-grade deepfake detection and media authentication for enterprise. Verify the provenance of every image, video, and voice — at scale, on mobile."
            items={[
              { name: 'Image & Video Forensics', tag: 'multi-model' },
              { name: 'Voice Authentication', tag: 'real-time' },
              { name: 'Chain-of-Custody Reports', tag: 'audit' },
            ]}
          />
          <SolutionCard
            tag="// studio"
            title="Touchstone Studios"
            subtitle="PREMIER EDITING AGENCY"
            icon={Clapperboard}
            description="Our in-house creative arm. Premier post-production and editing services for brands, founders, and films — engineered with the same precision as our software."
            items={[
              { name: 'Cinematic Video Editing', tag: 'long & short form' },
              { name: 'Motion Graphics & VFX', tag: 'broadcast-grade' },
              { name: 'Brand & Founder Content', tag: 'managed' },
            ]}
          />
        </div>
      </div>
    </section>
  )
}

const STUDIO_REEL = [
  {
    img: 'https://images.unsplash.com/photo-1614963326505-843868e1d83a',
    title: 'Brand Films',
    tag: 'CINEMATIC',
  },
  {
    img: 'https://images.pexels.com/photos/11553189/pexels-photo-11553189.jpeg',
    title: 'Founder Content',
    tag: 'LONG-FORM',
  },
  {
    img: 'https://images.unsplash.com/photo-1608699565424-597c238383c2',
    title: 'Color & Grade',
    tag: 'POST',
  },
  {
    img: 'https://images.pexels.com/photos/8100065/pexels-photo-8100065.jpeg',
    title: 'Motion & VFX',
    tag: 'BROADCAST',
  },
]

const STUDIO_SERVICES = [
  {
    icon: Film,
    title: 'Cinematic Editing',
    body: 'Long-form documentaries, brand films, podcast cutdowns, and ad spots — paced, scored, and finished to broadcast standards.',
  },
  {
    icon: Wand2,
    title: 'Motion Graphics & VFX',
    body: '2D/3D motion design, kinetic typography, lower-thirds systems, compositing, and visual effects for narrative and brand work.',
  },
  {
    icon: Palette,
    title: 'Color & Finishing',
    body: 'DaVinci-grade color science, sound design, deliverables in every aspect ratio and platform spec your team needs.',
  },
  {
    icon: Clapperboard,
    title: 'Managed Productions',
    body: 'End-to-end studio retainers for founders and brands — from scripting and shoot direction to publish-ready masters.',
  },
]

function Studios() {
  return (
    <section id="studios" className="relative py-28 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1117] via-[#0a0d12] to-[#0D1117] pointer-events-none" />
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[400px] h-[400px] bg-[#1FA9FF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-emerald/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative container mx-auto max-w-6xl px-5">
        <div className="grid lg:grid-cols-12 gap-12 mb-16 items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 border border-[#1FA9FF]/30 rounded-full bg-[#1FA9FF]/5">
              <Clapperboard className="w-3.5 h-3.5 text-[#1FA9FF]" strokeWidth={2} />
              <span className="font-mono text-[11px] tracking-widest uppercase text-[#1FA9FF]">
                Touchstone Studios · Premier Editing Agency
              </span>
            </div>
            <h2 className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              Frames that earn
              <br />
              <span className="text-[#1FA9FF]">attention.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#F0F6FC]/65 text-[15px] leading-relaxed">
              Our in-house creative arm. We craft cinematic, broadcast-grade video for founders, brands, and films — engineered with the same precision that defines our software.
            </p>
            <a
              href="mailto:touchstonelabs1@gmail.com?subject=Touchstone%20Studios%20%E2%80%94%20Project%20Inquiry"
              className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#1FA9FF] hover:text-emerald transition"
            >
              Start a Project <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-16">
          {STUDIO_REEL.map((r, i) => (
            <div
              key={r.title}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-[#161B22] cursor-pointer"
            >
              <img
                src={r.img}
                alt={r.title}
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-80 group-hover:opacity-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/40 to-transparent" />
              <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur border border-white/20 flex items-center justify-center group-hover:bg-[#1FA9FF] group-hover:border-[#1FA9FF] transition-all">
                <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
              </div>
              <div className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.25em] text-white/60">
                / 0{i + 1}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#1FA9FF] mb-1">
                  {r.tag}
                </div>
                <div className="font-mono text-sm font-semibold text-white">{r.title}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {STUDIO_SERVICES.map((s) => (
            <div
              key={s.title}
              className="group p-6 border border-white/10 rounded-xl bg-[#161B22]/60 hover:border-[#1FA9FF]/40 hover:bg-[#1FA9FF]/[0.03] transition-all"
            >
              <div className="w-10 h-10 rounded-md border border-[#1FA9FF]/30 bg-[#1FA9FF]/5 flex items-center justify-center mb-4">
                <s.icon className="w-4 h-4 text-[#1FA9FF]" strokeWidth={1.75} />
              </div>
              <h3 className="font-mono text-sm font-semibold mb-2 tracking-tight">{s.title}</h3>
              <p className="text-[#F0F6FC]/55 text-[13px] leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 border border-white/10 rounded-xl bg-[#161B22]/50 backdrop-blur">
          {[
            { k: '300+', v: 'projects delivered' },
            { k: '48h', v: 'turnaround on edits' },
            { k: '4K · 8K', v: 'finishing pipeline' },
            { k: '12+', v: 'industries served' },
          ].map((s) => (
            <div key={s.v} className="text-center md:text-left">
              <div className="font-mono text-2xl md:text-3xl font-bold text-[#1FA9FF] tracking-tight">
                {s.k}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/45 mt-1">
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PhilosophyPillar({ icon: Icon, title, body, idx }) {
  return (
    <div className="group relative p-8 border border-white/10 rounded-xl bg-[#161B22] hover:border-emerald/30 transition-all">
      <div className="absolute -top-3 left-7 font-mono text-[10px] uppercase tracking-[0.25em] text-emerald bg-[#0D1117] px-2">
        / 0{idx}
      </div>
      <div className="w-11 h-11 rounded-md bg-emerald/10 border border-emerald/20 flex items-center justify-center mb-5 group-hover:bg-emerald/15 transition">
        <Icon className="w-5 h-5 text-emerald" strokeWidth={1.75} />
      </div>
      <h3 className="font-mono text-lg font-semibold mb-2 tracking-tight">{title}</h3>
      <p className="text-[#F0F6FC]/60 text-[15px] leading-relaxed">{body}</p>
    </div>
  )
}

function Philosophy() {
  return (
    <section id="security" className="relative py-28 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade opacity-50 pointer-events-none" />
      <div className="relative container mx-auto max-w-6xl px-5">
        <div className="max-w-3xl mb-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald mb-3">
            [ 02 · Trust & Philosophy ]
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight">
            Engineering principles
            <br />
            <span className="text-[#F0F6FC]/40">not marketing promises.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <PhilosophyPillar
            idx={1}
            icon={Cpu}
            title="Deterministic Logic"
            body="Combining LLM speed with rule-based verification. Every output is checked, bounded, and explainable — never a coin flip."
          />
          <PhilosophyPillar
            idx={2}
            icon={ShieldCheck}
            title="Air-Gapped Privacy"
            body="Proprietary models that never train on your data. Deployed in your environment, controlled by your keys, observed by no one else."
          />
          <PhilosophyPillar
            idx={3}
            icon={FileCheck2}
            title="Audit-Ready"
            body="Complete traceability for every AI-driven decision. Cryptographically signed logs, exportable to your SIEM in one click."
          />
        </div>
      </div>
    </section>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', company: '', challenge: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.challenge) {
      toast.error('Please complete required fields.')
      return
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    if (!emailOk) {
      toast.error('Please enter a valid email address.')
      return
    }
    setLoading(true)
    const subject = `[Touchstone Labs] ${form.challenge} — ${form.name.trim()}`
    const bodyLines = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Primary Challenge: ${form.challenge}`,
      '',
      form.message.trim() ? form.message.trim() : '(No additional context provided)',
    ].filter((line) => line !== null)
    const mailtoUrl = `mailto:touchstonelabs1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
    window.location.href = mailtoUrl
    toast.success('Opening your email client to send directly.')
    setSubmitted(true)
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="p-10 border border-emerald/40 rounded-xl bg-emerald/[0.04] emerald-glow-sm text-center">
        <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-emerald/15 flex items-center justify-center">
          <ShieldCheck className="w-6 h-6 text-emerald" />
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-2">
          // email_draft_ready
        </div>
        <h3 className="font-mono text-2xl font-bold mb-3">Ready to send.</h3>
        <p className="text-[#F0F6FC]/60 max-w-md mx-auto">
          Your email client should open with your message pre-filled for{' '}
          <a href="mailto:touchstonelabs1@gmail.com" className="text-emerald hover:underline">
            touchstonelabs1@gmail.com
          </a>
          . No data is stored on this website.
        </p>
        <Button
          onClick={() => setSubmitted(false)}
          variant="outline"
          className="mt-6 border-white/15 bg-transparent hover:bg-white/5 font-mono text-xs"
        >
          Edit message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="name" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/60">
            Name *
          </Label>
          <Input
            id="name"
            value={form.name}
            onChange={onChange('name')}
            placeholder="Jane Doe"
            className="bg-black/40 border-white/10 h-11 font-mono text-sm focus:border-emerald focus-visible:ring-emerald/30"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/60">
            Company Email *
          </Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={onChange('email')}
            placeholder="jane@enterprise.com"
            className="bg-black/40 border-white/10 h-11 font-mono text-sm focus:border-emerald focus-visible:ring-emerald/30"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="company" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/60">
          Company
        </Label>
        <Input
          id="company"
          value={form.company}
          onChange={onChange('company')}
          placeholder="Acme Corp"
          className="bg-black/40 border-white/10 h-11 font-mono text-sm focus:border-emerald focus-visible:ring-emerald/30"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="challenge" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/60">
          Primary Challenge *
        </Label>
        <select
          id="challenge"
          value={form.challenge}
          onChange={onChange('challenge')}
          className="w-full h-11 rounded-md bg-black/40 border border-white/10 px-3 pr-10 font-mono text-sm text-[#F0F6FC] focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
        >
          <option value="" disabled>Select a challenge…</option>
          {CHALLENGES.map((c) => (
            <option key={c} value={c} className="bg-[#0D1117]">{c}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/60">
          Additional Context
        </Label>
        <textarea
          id="message"
          value={form.message}
          onChange={onChange('message')}
          rows={4}
          placeholder="Briefly describe your use case…"
          className="w-full rounded-md bg-black/40 border border-white/10 p-3 font-mono text-sm text-[#F0F6FC] placeholder:text-[#F0F6FC]/30 focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30 resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-emerald hover:bg-emerald/90 text-[#0D1117] font-mono text-sm h-12 emerald-glow-sm disabled:opacity-60"
      >
        {loading ? (
          <>
            <Terminal className="w-4 h-4 mr-2 animate-pulse" /> Transmitting…
          </>
        ) : (
          <>
            Send Secure Transmission <ArrowRight className="w-4 h-4 ml-2" />
          </>
        )}
      </Button>

      <p className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0F6FC]/35">
        // Sends via your email client · No database · No tracking
      </p>
    </form>
  )
}

function Contact() {
  return (
    <section id="contact" className="relative py-28 border-t border-white/5">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald mb-3">
              [ 03 · Contact ]
            </div>
            <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Start a <span className="text-emerald">conversation.</span>
            </h2>
            <p className="text-[#F0F6FC]/60 leading-relaxed text-[15px] mb-10">
              Tell us about your environment and your constraints. We&apos;ll respond with a technical brief tailored to your stack — not a sales pitch.
            </p>

            <div className="mb-8 p-5 border border-white/10 rounded-xl bg-[#161B22]/60">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-3">
                // direct_line
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-emerald/30 bg-emerald/5 flex items-center justify-center font-mono text-sm font-bold text-emerald shrink-0">
                  MS
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-base font-semibold text-[#F0F6FC]">Mohd Salman</div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-[#F0F6FC]/50 mt-0.5">
                    Founder · Touchstone Labs
                  </div>
                  <a
                    href="mailto:touchstonelabs1@gmail.com"
                    className="mt-2 inline-flex items-center gap-2 font-mono text-sm text-emerald hover:underline break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    touchstonelabs1@gmail.com
                  </a>
                  <a
                    href="tel:+919870890131"
                    className="mt-1.5 flex items-center gap-2 font-mono text-sm text-[#F0F6FC]/80 hover:text-emerald transition"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    +91 98708 90131
                  </a>
                  <a
                    href="https://x.com/MdSam464"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 flex items-center gap-2 font-mono text-sm text-[#F0F6FC]/80 hover:text-emerald transition"
                  >
                    <Twitter className="w-3.5 h-3.5 shrink-0" />
                    @MdSam464
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: Shield, label: 'NDA available on request' },
                { icon: GitBranch, label: 'On-prem & private cloud deploys' },
                { icon: Sparkles, label: 'Pilots typically start in < 14 days' },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-emerald/5 border border-emerald/20 flex items-center justify-center">
                    <b.icon className="w-4 h-4 text-emerald" strokeWidth={1.75} />
                  </div>
                  <span className="font-mono text-sm text-[#F0F6FC]/75">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="p-7 md:p-9 border border-white/10 rounded-xl bg-[#161B22]">
              <ContactForm />
            </div>
          </div>
        </div>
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
            <a href="#top" className="inline-block mb-4">
              <img src="/touchstone-logo.png" alt="Touchstone Labs" className="h-10 w-auto" />
            </a>
            <p className="text-[#F0F6FC]/55 text-sm leading-relaxed max-w-xs">
              Enterprise-grade AI wrapper mobile apps. Deterministic. Air-gapped. Audit-ready.
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-4">
              // navigate
            </div>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-mono text-sm text-[#F0F6FC]/70 hover:text-emerald transition">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-4">
              // direct_line
            </div>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:touchstonelabs1@gmail.com"
                  className="inline-flex items-center gap-2 font-mono text-sm text-[#F0F6FC]/80 hover:text-emerald transition break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  touchstonelabs1@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919870890131"
                  className="inline-flex items-center gap-2 font-mono text-sm text-[#F0F6FC]/80 hover:text-emerald transition"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  +91 98708 90131
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/MdSam464"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm text-[#F0F6FC]/80 hover:text-emerald transition"
                >
                  <Twitter className="w-3.5 h-3.5 shrink-0" />
                  @MdSam464
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <span className="font-mono text-xs text-[#F0F6FC]/50">
            © {new Date().getFullYear()} Touchstone Labs — All rights reserved
          </span>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[#F0F6FC]/40">
            <span className="w-1.5 h-1.5 bg-emerald rounded-full pulse-dot" /> All Systems · Nominal
          </div>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <main className="min-h-screen bg-[#0D1117] text-[#F0F6FC]">
      <Header />
      <Hero />
      <Solutions />
      <Studios />
      <Philosophy />
      <Contact />
      <Footer />
    </main>
  )
}

export default App
