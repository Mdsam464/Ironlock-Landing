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
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Brain,
  Skull,
  Ban,
  Monitor,
  Wifi,
  EyeOff,
  Server,
  HardDrive,
  Apple,
  Cpu,
  Zap,
  Mail,
  Phone,
  Twitter,
  Check,
  X,
  Terminal,
  Flame,
} from 'lucide-react'

const NAV_LINKS = [
  { label: 'Why IronLock', href: '#pain' },
  { label: 'Features', href: '#features' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Download', href: '#download' },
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
            <ArrowLeft className="w-3.5 h-3.5" /> Touchstone
          </Link>
          <a
            href="https://play.google.com/store/apps/details?id=com.ironlock.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-white/15 bg-black hover:border-emerald/60 transition"
          >
            <GooglePlayIcon className="w-4 h-4" />
            <span className="font-sans text-xs font-semibold text-white">Google Play</span>
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative pt-36 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-emerald/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative container mx-auto max-w-5xl px-5 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-7 border border-emerald/30 rounded-full bg-emerald/5">
          <Lock className="w-3.5 h-3.5 text-emerald" />
          <span className="font-mono text-[11px] tracking-widest uppercase text-emerald">
            IronLock · by Touchstone Labs
          </span>
        </div>

        <h1 className="font-mono text-5xl md:text-7xl lg:text-[88px] font-bold tracking-tighter leading-[0.95] max-w-5xl mx-auto">
          The <span className="text-emerald">Nuclear Option</span>
          <br />
          for Human Potential.
        </h1>

        <p className="mt-8 text-lg md:text-xl text-[#F0F6FC]/65 max-w-3xl mx-auto leading-relaxed">
          Stop porn addiction and doom-scrolling and start doing.{' '}
          <span className="text-[#F0F6FC]"> IronLock is a &quot;no-loophole&quot; blocker.</span>
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap">
          <GooglePlayButton />
          <AppStoreButton />
          <a href="#download">
            <Button className="bg-emerald hover:bg-emerald/90 text-[#0D1117] font-mono text-sm h-14 px-7 emerald-glow-sm">
              <HardDrive className="w-4 h-4 mr-2" />
              Desktop
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </a>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F0F6FC]/55">
          <span className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-emerald" /> No credit card required
          </span>
          <span className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-emerald" /> Pure focus, guaranteed
          </span>
        </div>

        {/* Lock countdown visual */}
        <div className="mt-16 max-w-3xl mx-auto">
          <LockTerminal />
        </div>
      </div>
    </section>
  )
}

function GooglePlayIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <path fill="#00D4FF" d="M325.3 234.3L104.8 13.2 47.1 64.9z" />
      <path fill="#FFE000" d="M468.9 256l-87.7-51.2-58 51.2 58 51.2z" />
      <path fill="#FF3A44" d="M325.3 277.7l-220.5 221.1 220.5-128.9z" />
      <path fill="#00F076" d="M47.1 64.9l278.2 169.4-220.5-221.1z" />
      <path fill="#00C760" d="M47.1 64.9v382.2l278.2-191.1z" />
      <path fill="#FFBD00" d="M381.2 204.8L323.2 256l58 51.2 87.7-51.2z" />
    </svg>
  )
}

function AppleStoreIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 384 512" className={className} aria-hidden="true" fill="currentColor">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
    </svg>
  )
}

function GooglePlayButton({ block = false }) {
  return (
    <a
      href="https://play.google.com/store/apps/details?id=com.ironlock.app"
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center gap-3 h-14 px-5 rounded-lg border border-white/15 bg-black hover:border-emerald/60 hover:bg-[#0a0d12] transition-all emerald-glow-sm ${
        block ? 'w-full justify-center' : ''
      }`}
    >
      <GooglePlayIcon className="w-7 h-7" />
      <div className="flex flex-col items-start leading-none">
        <span className="font-sans text-[10px] uppercase tracking-widest text-white/70">
          Get it on
        </span>
        <span className="font-sans text-xl font-semibold text-white -mt-0.5">
          Google Play
        </span>
      </div>
    </a>
  )
}

function AppStoreButton({ block = false, soon = true }) {
  const Inner = (
    <>
      <AppleStoreIcon className="w-7 h-7 text-white" />
      <div className="flex flex-col items-start leading-none">
        <span className="font-sans text-[10px] uppercase tracking-widest text-white/70">
          Download on the
        </span>
        <span className="font-sans text-xl font-semibold text-white -mt-0.5">
          App Store
        </span>
      </div>
      {soon && (
        <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-emerald text-[#0D1117] font-mono text-[9px] uppercase tracking-widest font-bold">
          Soon
        </span>
      )}
    </>
  )

  const classes = `group relative inline-flex items-center gap-3 h-14 px-5 rounded-lg border border-white/15 bg-black transition-all ${
    soon
      ? 'opacity-70 cursor-not-allowed'
      : 'hover:border-emerald/60 hover:bg-[#0a0d12] emerald-glow-sm'
  } ${block ? 'w-full justify-center' : ''}`

  if (soon) {
    return (
      <div className={classes} aria-disabled="true" title="Coming soon on the App Store">
        {Inner}
      </div>
    )
  }

  return (
    <a
      href="https://apps.apple.com/app/ironlock"
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {Inner}
    </a>
  )
}

function LockTerminal() {
  return (
    <div className="relative rounded-xl border border-white/10 bg-[#0a0d12] overflow-hidden shadow-2xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-black/40">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald" />
        </div>
        <div className="flex-1 text-center font-mono text-[11px] text-[#F0F6FC]/45">
          ironlock — sessions/deep-work.lock
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald">
          <span className="w-1.5 h-1.5 bg-emerald rounded-full pulse-dot" /> Locked
        </div>
      </div>

      <div className="p-6 md:p-8 text-left font-mono text-[13px] leading-relaxed">
        <div className="text-[#F0F6FC]/50">
          <span className="text-emerald">$</span> ironlock start --duration 4h --strict
        </div>
        <div className="text-[#F0F6FC]/40 mt-1">↳ initializing local VPN sinkhole...</div>
        <div className="text-[#F0F6FC]/40">↳ binding system-wide DNS...</div>
        <div className="text-[#F0F6FC]/40">↳ patching kill-switch handlers...</div>

        <div className="mt-4 grid sm:grid-cols-3 gap-2 text-[11px]">
          {[
            { l: 'pornhub.com', s: 'sinkholed' },
            { l: 'reddit.com', s: 'sinkholed' },
            { l: 'tiktok.com', s: 'sinkholed' },
            { l: 'twitter.com', s: 'sinkholed' },
            { l: 'instagram.com', s: 'sinkholed' },
            { l: 'bet365.com', s: 'sinkholed' },
          ].map((d) => (
            <div key={d.l} className="flex items-center justify-between px-2.5 py-1.5 bg-red-500/[0.06] border border-red-500/20 rounded">
              <span className="text-[#F0F6FC]/65 truncate"><X className="w-3 h-3 inline mr-1 text-red-400" />{d.l}</span>
              <span className="text-red-400/70 uppercase tracking-widest text-[9px]">{d.s}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="text-emerald">
            ✓ Lock engaged. <span className="text-[#F0F6FC]/50">No bypass available for</span>{' '}
            <span className="text-emerald font-bold">3h 58m 22s</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function PainPoint() {
  return (
    <section id="pain" className="relative py-24 border-t border-white/5 overflow-hidden">
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[400px] h-[400px] bg-red-500/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[400px] h-[400px] bg-emerald/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="relative container mx-auto max-w-5xl px-5">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 border border-red-500/30 rounded-full bg-red-500/[0.04]">
            <Skull className="w-3.5 h-3.5 text-red-400" />
            <span className="font-mono text-[11px] tracking-widest uppercase text-red-400">
              The uncomfortable truth
            </span>
          </div>

          <h2 className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] max-w-4xl mx-auto">
            You are being <span className="text-red-400">outsmarted</span>
            <br />
            by algorithms.
          </h2>

          <p className="mt-7 text-lg text-[#F0F6FC]/70 max-w-3xl mx-auto leading-relaxed">
            Every app on your phone is designed by thousands of engineers to keep you scrolling.
            You don&apos;t need <span className="line-through text-[#F0F6FC]/40">&quot;self-control,&quot;</span>{' '}
            you need a <span className="text-emerald font-semibold">fortress.</span>
          </p>

          <p className="mt-5 text-lg text-[#F0F6FC]/55 max-w-3xl mx-auto leading-relaxed">
            IronLock provides the <span className="text-[#F0F6FC]">digital sovereignty</span> you need
            to do deep work in an age of infinite distraction.
          </p>
        </div>

        {/* Versus split */}
        <div className="mt-16 grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          <div className="p-6 border border-red-500/20 rounded-xl bg-red-500/[0.03]">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-red-400 mb-4">
              // them
            </div>
            <ul className="space-y-2.5">
              {[
                '1,000+ engineers per app',
                'Infinite scroll · variable rewards',
                'Hijacking your dopamine loop',
                'Optimized to waste your day',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-[14px] text-[#F0F6FC]/65">
                  <X className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 border border-emerald/30 rounded-xl bg-emerald/[0.03] emerald-glow-sm">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-4">
              // you, with ironlock
            </div>
            <ul className="space-y-2.5">
              {[
                'A wall you cannot climb',
                'Zero loopholes · zero exceptions',
                'Reclaim your attention span',
                'Optimized for your future self',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-[14px] text-[#F0F6FC]/85">
                  <Check className="w-4 h-4 text-emerald mt-0.5 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

const FEATURES = [
  {
    icon: Ban,
    badge: '01',
    title: 'No Loopholes',
    body: 'Once the timer starts, the lock is absolute. No settings bypasses, no "force stop" tricks, and no "uninstall" escapes.',
    detail: 'Engineered against every workaround in the book.',
  },
  {
    icon: Monitor,
    badge: '02',
    title: 'Desktop Command',
    body: 'Built with Tauri (Rust) for Windows and Mac. Lightweight, secure, and impossible to kill via Task Manager.',
    detail: 'Native performance. Sub-20MB footprint.',
  },
  {
    icon: Wifi,
    badge: '03',
    title: 'Universal Shield',
    body: 'A system-wide local VPN that sinkholes explicit content and gambling sites across every browser you own.',
    detail: 'Chrome · Safari · Firefox · Edge · Brave · Arc — covered.',
  },
]

function Features() {
  return (
    <section id="features" className="relative py-24 border-t border-white/5">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald mb-3">
            [ 01 · The IronLock Edge ]
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight">
            Key Features.
            <br />
            <span className="text-[#F0F6FC]/40">Built to be unbreakable.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group relative p-8 border border-white/10 rounded-xl bg-[#161B22] hover:border-emerald/40 hover:-translate-y-0.5 transition-all scan-line overflow-hidden"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-lg border border-emerald/30 bg-emerald/5 flex items-center justify-center group-hover:bg-emerald/10 transition">
                  <f.icon className="w-5 h-5 text-emerald" strokeWidth={1.75} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald/70 border border-emerald/20 rounded px-2 py-1">
                  / {f.badge}
                </span>
              </div>

              <h3 className="font-mono text-xl font-bold mb-3 tracking-tight">{f.title}</h3>
              <p className="text-[#F0F6FC]/65 text-[15px] leading-relaxed">{f.body}</p>

              <div className="mt-5 pt-5 border-t border-white/5 flex items-center gap-2 font-mono text-[11px] text-emerald/80">
                <Zap className="w-3.5 h-3.5" />
                <span>{f.detail}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Platform strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-5 items-center justify-items-center gap-y-6 p-8 border border-white/10 rounded-xl bg-[#161B22]/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-emerald/5 border border-emerald/20 flex items-center justify-center">
              <GooglePlayIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono text-sm font-semibold">Android</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-emerald">live · play store</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-white/5 border border-white/15 flex items-center justify-center">
              <AppleStoreIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-mono text-sm font-semibold">iOS</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#F0F6FC]/45">coming soon</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-emerald/5 border border-emerald/20 flex items-center justify-center">
              <Monitor className="w-5 h-5 text-emerald" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-mono text-sm font-semibold">Windows</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#F0F6FC]/40">10 · 11</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-emerald/5 border border-emerald/20 flex items-center justify-center">
              <Apple className="w-5 h-5 text-emerald" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-mono text-sm font-semibold">macOS</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#F0F6FC]/40">Intel · Apple Silicon</div>
            </div>
          </div>

          <div className="flex items-center gap-3 col-span-2 md:col-span-1">
            <div className="w-10 h-10 rounded-md bg-emerald/5 border border-emerald/20 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-emerald" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-mono text-sm font-semibold">Tauri + Rust</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#F0F6FC]/40">native · &lt; 20MB</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Privacy() {
  return (
    <section id="privacy" className="relative py-24 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade opacity-40 pointer-events-none" />

      <div className="relative container mx-auto max-w-6xl px-5">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald mb-3">
              [ 02 · Privacy First ]
            </div>
            <h2 className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              Your focus
              <br />
              is <span className="text-emerald">private.</span>
            </h2>
            <p className="mt-7 text-[#F0F6FC]/70 text-lg leading-relaxed max-w-lg">
              We don&apos;t track your browsing history, we don&apos;t sell your data, and we don&apos;t use the cloud for your personal blocklists.
            </p>
            <p className="mt-5 text-[#F0F6FC]/55 text-[15px] leading-relaxed max-w-lg">
              All processing happens <span className="text-emerald font-semibold">locally on your device.</span> Secure by design.
            </p>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {[
              { icon: EyeOff, t: 'Zero Tracking', b: 'No analytics. No telemetry. No "anonymous" metrics. Nothing leaves your machine.' },
              { icon: Ban, t: 'Never Sold', b: 'You are not the product. IronLock has no ads, no affiliate tricks, no data deals.' },
              { icon: HardDrive, t: 'Local-Only Lists', b: 'Your blocklists, schedules, and configs live exclusively on your device.' },
              { icon: ShieldCheck, t: 'Secure by Design', b: 'Built in Rust. Memory-safe. Auditable. Open architecture for verification.' },
            ].map((p) => (
              <div
                key={p.t}
                className="p-6 border border-white/10 rounded-xl bg-[#161B22] hover:border-emerald/30 transition-all"
              >
                <div className="w-10 h-10 rounded-md bg-emerald/5 border border-emerald/20 flex items-center justify-center mb-4">
                  <p.icon className="w-4 h-4 text-emerald" strokeWidth={1.75} />
                </div>
                <h3 className="font-mono text-sm font-semibold mb-2 tracking-tight">{p.t}</h3>
                <p className="text-[#F0F6FC]/55 text-[13px] leading-relaxed">{p.b}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Promise card */}
        <div className="mt-14 max-w-3xl mx-auto p-7 border border-emerald/30 rounded-xl bg-emerald/[0.03] emerald-glow-sm">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="w-12 h-12 rounded-md bg-emerald/10 border border-emerald/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-2">
                // the IronLock promise
              </div>
              <p className="text-[#F0F6FC]/85 text-[15px] leading-relaxed">
                Your blocklist is yours. Your sessions are yours. Your focus is yours.
                <span className="text-emerald font-semibold"> We just build the fortress.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Download() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    if (!email) {
      toast.error('Enter your email')
      return
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!emailOk) {
      toast.error('Enter a valid email address')
      return
    }
    setLoading(true)
    const subject = 'IronLock Desktop Installer Request'
    const body = `Hi Touchstone Labs,\n\nPlease send me the IronLock desktop installer link.\n\nReply email: ${email.trim()}`
    window.location.href = `mailto:touchstonelabs1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    toast.success('Opening your email client to request the installer.')
    setDone(true)
    setLoading(false)
  }

  return (
    <section id="download" className="relative py-24 border-t border-white/5 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative container mx-auto max-w-3xl px-5 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 border border-emerald/30 rounded-full bg-emerald/5">
          <Flame className="w-3.5 h-3.5 text-emerald" />
          <span className="font-mono text-[11px] tracking-widest uppercase text-emerald">
            Reclaim your hours
          </span>
        </div>
        <h2 className="font-mono text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
          Lock the noise.
          <br />
          <span className="text-emerald">Unlock yourself.</span>
        </h2>
        <p className="mt-5 text-[#F0F6FC]/65 text-lg max-w-xl mx-auto">
          Free. No credit card. Mobile is live now — desktop installer drops to your inbox.
        </p>

        {/* Google Play + App Store primary CTAs */}
        <div className="mt-9 flex flex-col sm:flex-row justify-center items-center gap-3 flex-wrap">
          <GooglePlayButton />
          <AppStoreButton />
        </div>

        <div className="mt-7 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-white/10" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#F0F6FC]/40">
            or get desktop
          </span>
          <div className="h-px w-12 bg-white/10" />
        </div>

        {done ? (
          <div className="mt-10 p-8 border border-emerald/40 rounded-xl bg-emerald/[0.04] emerald-glow-sm">
            <ShieldCheck className="w-8 h-8 text-emerald mx-auto mb-3" />
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald mb-2">
              // email_draft_ready
            </div>
            <h3 className="font-mono text-xl font-bold mb-2">Send your request.</h3>
            <p className="text-[#F0F6FC]/60 text-sm">
              Your email client should open a pre-filled request to{' '}
              <a href="mailto:touchstonelabs1@gmail.com" className="text-emerald hover:underline">
                touchstonelabs1@gmail.com
              </a>{' '}
              for <span className="text-emerald">{email}</span>.
            </p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-10 max-w-xl mx-auto p-2 border border-white/10 rounded-xl bg-[#161B22] flex flex-col sm:flex-row gap-2"
          >
            <Input
              type="email"
              placeholder="you@email.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent border-0 h-11 font-mono text-sm focus-visible:ring-0"
            />
            <Button
              type="submit"
              disabled={loading}
              className="bg-emerald hover:bg-emerald/90 text-[#0D1117] font-mono text-sm h-11 px-6"
            >
              {loading ? 'Sending…' : (<><HardDrive className="w-3.5 h-3.5 mr-2" />Get Installer</>)}
            </Button>
          </form>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F0F6FC]/50">
          <span className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald" /> Free forever</span>
          <span className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald" /> No tracking</span>
          <span className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald" /> Android · Windows · macOS</span>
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
            <Link href="/" className="inline-block mb-4">
              <img src="/touchstone-logo.png" alt="Touchstone Labs" className="h-10 w-auto" />
            </Link>
            <p className="text-[#F0F6FC]/55 text-sm leading-relaxed max-w-xs">
              IronLock is a product of Touchstone Labs — the fortress for human focus.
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
                  ← Touchstone Labs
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
            <span className="w-1.5 h-1.5 bg-emerald rounded-full pulse-dot" /> Locked · Loaded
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
      <PainPoint />
      <Features />
      <Privacy />
      <Download />
      <Footer />
    </main>
  )
}
