'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, Sparkles, Zap, ShieldCheck, MousePointerClick, Smartphone, Gauge,
  Eye, LineChart, Trophy, CheckCircle2, AlertTriangle, Loader2, Download, Calendar,
  Palette, Star, ChevronRight, Target, Layers, BarChart3, Lock, Globe, Share2, Link2, Check, FileDown
} from 'lucide-react'

const LOGO = 'https://customer-assets.emergentagent.com/job_44da1fea-cc99-455d-8aea-eb3976382e0b/artifacts/7fnruj2a_WA-Logo.png'
const ACCENT = '#f5a623'
const NAVY = '#0a1a2f'

const Navbar = ({ onScrollTo }) => (
  <header className="fixed top-0 inset-x-0 z-50 glass border-b border-black/5">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img src={LOGO} alt="Webastra" className="h-9 w-9 rounded-md object-contain bg-[#0a1a2f]" />
        <span className="font-bold tracking-tight text-[15px]">WEBASTRA<span style={{color:ACCENT}}>.</span></span>
      </div>
      <nav className="hidden md:flex items-center gap-8 text-sm text-[#0a1a2f]/70">
        <button onClick={() => onScrollTo('features')} className="hover:text-[#0a1a2f] transition">Features</button>
        <button onClick={() => onScrollTo('how')} className="hover:text-[#0a1a2f] transition">How it works</button>
        <button onClick={() => onScrollTo('pricing')} className="hover:text-[#0a1a2f] transition">Pricing</button>
        <button onClick={() => onScrollTo('faq')} className="hover:text-[#0a1a2f] transition">FAQ</button>
      </nav>
      <button onClick={() => onScrollTo('audit')} className="px-4 py-2 rounded-full bg-[#0a1a2f] text-white text-sm font-medium hover:bg-black transition flex items-center gap-1.5">
        Get Free Audit <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  </header>
)

const ScoreRing = ({ value = 0, size = 120, stroke = 10, label, sub }) => {
  const radius = (size - stroke) / 2
  const c = 2 * Math.PI * radius
  const off = c - (value / 100) * c
  const color = value >= 80 ? '#10b981' : value >= 60 ? ACCENT : value >= 40 ? '#f97316' : '#ef4444'
  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size/2} cy={size/2} r={radius} stroke="rgba(255,255,255,0.12)" strokeWidth={stroke} fill="none" />
          <motion.circle
            cx={size/2} cy={size/2} r={radius} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round"
            strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: off }} transition={{ duration: 1.4, ease: 'easeOut' }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-3xl font-bold tabular-nums text-white">{Math.round(value)}</div>
          {sub && <div className="text-[10px] uppercase tracking-wider text-white/50">{sub}</div>}
        </div>
      </div>
      {label && <div className="mt-2 text-xs font-medium text-black/60 uppercase tracking-wider">{label}</div>}
    </div>
  )
}

const MiniScore = ({ label, value, icon: Icon }) => {
  const color = value >= 80 ? '#10b981' : value >= 60 ? ACCENT : value >= 40 ? '#f97316' : '#ef4444'
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-black/5 bg-white hover:shadow-md transition">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${color}1a`, color }}><Icon className="w-4 h-4" /></div>
        <div>
          <div className="text-xs uppercase tracking-wider text-black/40">{label}</div>
          <div className="text-lg font-bold tabular-nums" style={{ color: NAVY }}>{value}<span className="text-sm text-black/30">/100</span></div>
        </div>
      </div>
      <div className="w-16 h-1.5 bg-black/5 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  )
}

const HeroDashboardPreview = () => (
  <div className="relative rounded-2xl bg-white shadow-[0_30px_80px_-20px_rgba(10,26,47,0.25)] border border-black/5 overflow-hidden">
    <div className="flex items-center gap-1.5 px-4 py-3 border-b border-black/5 bg-gradient-to-b from-black/[0.02] to-transparent">
      <span className="w-3 h-3 rounded-full bg-red-400/80" />
      <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
      <span className="w-3 h-3 rounded-full bg-green-400/80" />
      <div className="ml-3 text-[11px] text-black/40 font-mono">webastra.app/audit/yourdomain.com</div>
    </div>
    <div className="p-6 grid grid-cols-12 gap-4">
      <div className="col-span-5 flex flex-col items-center justify-center bg-gradient-to-br from-[#0a1a2f] to-[#1e3a5f] rounded-xl p-6 text-white">
        <div className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-2">Overall Score</div>
        <div className="relative">
          <ScoreRing value={72} size={140} stroke={12} sub="of 100" />
        </div>
        <div className="mt-3 text-[11px] opacity-70">Above industry average</div>
      </div>
      <div className="col-span-7 grid grid-cols-2 gap-3">
        <MiniScore label="UX" value={78} icon={Eye} />
        <MiniScore label="Conversion" value={64} icon={MousePointerClick} />
        <MiniScore label="Trust" value={82} icon={ShieldCheck} />
        <MiniScore label="Mobile" value={71} icon={Smartphone} />
      </div>
      <div className="col-span-12 rounded-xl border border-black/5 p-4 bg-gradient-to-br from-white to-amber-50/40">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4" style={{color:ACCENT}} />
          <div className="text-xs font-semibold uppercase tracking-wider">AI Recommendation</div>
        </div>
        <div className="text-sm text-black/70 leading-relaxed">Hero CTA lacks contrast against accent color — A/B test a high-saturation primary CTA in the upper-right above the fold. Estimated lift: <span className="font-semibold text-emerald-600">+18-26% conversions</span>.</div>
      </div>
    </div>
    <div className="absolute -top-4 -right-4 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#0a1a2f]" style={{background:ACCENT}}>LIVE AUDIT</div>
  </div>
)

const UrlForm = ({ onAudit, loading, error }) => {
  const [url, setUrl] = useState('')
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (url.trim()) onAudit(url.trim()) }} className="w-full max-w-2xl">
      <div className="flex flex-col sm:flex-row gap-2 p-2 rounded-2xl bg-white border border-black/10 shadow-[0_20px_50px_-20px_rgba(10,26,47,0.25)]">
        <div className="flex items-center gap-2 flex-1 px-4">
          <Globe className="w-5 h-5 text-black/30" />
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Enter your website URL (e.g. stripe.com)"
            className="flex-1 py-3 outline-none bg-transparent text-[15px] placeholder:text-black/30" disabled={loading} />
        </div>
        <button type="submit" disabled={loading || !url.trim()}
          className="px-6 py-3 rounded-xl bg-[#0a1a2f] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-black disabled:opacity-50 transition group">
          {loading ? (<><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</>) : (<>Analyze My Website <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" /></>)}
        </button>
      </div>
      {error && <div className="mt-3 text-sm text-red-600 flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> {error}</div>}
      <div className="mt-3 flex items-center gap-4 text-xs text-black/40">
        <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> No signup required</span>
        <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Full report in ~30s</span>
        <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> 100% free</span>
      </div>
    </form>
  )
}

const LoadingState = ({ url }) => {
  const steps = [
    'Capturing homepage screenshot...',
    'Extracting structure & metadata...',
    'Running AI vision analysis...',
    'Evaluating UX patterns...',
    'Detecting conversion friction...',
    'Scoring trust & branding...',
    'Generating strategic recommendations...',
  ]
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(p => Math.min(p+1, steps.length-1)), 3500); return () => clearInterval(t) }, [])
  return (
    <div className="max-w-2xl mx-auto py-20 text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#0a1a2f] mb-6 relative">
        <Loader2 className="w-10 h-10 text-white animate-spin" />
        <div className="absolute inset-0 rounded-full shimmer" />
      </div>
      <h2 className="text-3xl font-bold mb-2">Auditing <span className="font-mono text-[#f5a623]">{url}</span></h2>
      <p className="text-black/50 mb-8">Our AI is performing an expert-level analysis. This typically takes 25-45 seconds.</p>
      <div className="space-y-2 text-left bg-white border border-black/5 rounded-xl p-6 shadow-sm">
        {steps.map((s, idx) => (
          <div key={idx} className={`flex items-center gap-3 text-sm transition-all ${idx > i ? 'opacity-30' : 'opacity-100'}`}>
            {idx < i ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : idx === i ? <Loader2 className="w-4 h-4 animate-spin" style={{color:ACCENT}} /> : <div className="w-4 h-4 rounded-full border-2 border-black/15" />}
            <span>{s}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const severityColor = (s) => ({
  critical: { bg: '#fee2e2', text: '#991b1b', dot: '#dc2626' },
  high: { bg: '#ffedd5', text: '#9a3412', dot: '#f97316' },
  medium: { bg: '#fef3c7', text: '#854d0e', dot: '#f5a623' },
  low: { bg: '#dcfce7', text: '#166534', dot: '#10b981' },
}[s?.toLowerCase()] || { bg: '#f3f4f6', text: '#374151', dot: '#6b7280' })

const AuditResults = ({ data, onReset }) => {
  const a = data.audit || {}
  const s = a.scores || {}
  const [copied, setCopied] = useState(false)
  const shareLink = typeof window !== 'undefined' ? `${window.location.origin}/r/${data.id}` : ''
  const copyShare = async () => {
    try { await navigator.clipboard.writeText(shareLink); setCopied(true); setTimeout(() => setCopied(false), 2200) }
    catch { window.prompt('Copy share link:', shareLink) }
  }
  const scoreList = [
    ['UX', s.ux, Eye], ['Conversion', s.conversion, MousePointerClick], ['Trust', s.trust, ShieldCheck],
    ['Mobile', s.mobile, Smartphone], ['Performance', s.performance, Gauge], ['Accessibility', s.accessibility, Lock], ['Brand Clarity', s.brand_clarity, Palette],
  ]
  return (
    <div className="max-w-6xl mx-auto px-6 pb-32">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <button onClick={onReset} className="text-xs text-black/40 hover:text-black/70 mb-2 flex items-center gap-1">← New audit</button>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-bold tracking-tight">{a.brand_name || new URL(data.url).hostname}</h1>
            <a href={data.url} target="_blank" rel="noreferrer" className="text-sm text-black/40 hover:text-[#f5a623] font-mono">{new URL(data.url).hostname} ↗</a>
          </div>
          <p className="text-lg text-black/60 mt-2 max-w-3xl italic">"{a.one_line_verdict}"</p>
        </div>
        <div className="flex gap-2">
          <button onClick={copyShare} className="px-4 py-2.5 rounded-xl border border-black/10 text-sm font-medium hover:bg-black/5 transition flex items-center gap-1.5">{copied ? <><Check className="w-4 h-4 text-emerald-500" /> Copied!</> : <><Link2 className="w-4 h-4" /> Share</>}</button>
          <a href={`/api/audit/${data.id}/pdf`} className="px-4 py-2.5 rounded-xl border border-black/10 text-sm font-medium hover:bg-black/5 transition flex items-center gap-1.5"><FileDown className="w-4 h-4" /> Download PDF</a>
          <button className="px-4 py-2.5 rounded-xl bg-[#0a1a2f] text-white text-sm font-medium hover:bg-black transition flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Book Strategy Call</button>
        </div>
      </div>

      {/* HERO SCORE + SCREENSHOT */}
      <div className="grid lg:grid-cols-12 gap-6 mb-8">
        <div className="lg:col-span-5 relative rounded-2xl bg-gradient-to-br from-[#0a1a2f] to-[#1e3a5f] p-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-30" />
          <div className="relative">
            <div className="text-[10px] uppercase tracking-[0.25em] opacity-60 mb-1">Overall Website Score</div>
            <div className="flex items-end gap-2 mb-4">
              <div className="text-7xl font-bold tabular-nums">{s.overall || 0}</div>
              <div className="text-2xl opacity-50 mb-2">/100</div>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-6">
              <motion.div initial={{ width: 0 }} animate={{ width: `${s.overall || 0}%` }} transition={{ duration: 1.2, ease: 'easeOut' }} className="h-full rounded-full" style={{ background: ACCENT }} />
            </div>
            <div className="text-sm leading-relaxed opacity-90">{a.executive_summary}</div>
          </div>
        </div>
        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-black/5 bg-black/5 relative" style={{ minHeight: 360 }}>
          <img src={data.screenshot_url} alt="site screenshot" className="w-full h-full object-cover object-top" onError={(e) => { e.target.style.display = 'none' }} />
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-[10px] font-bold tracking-wider uppercase">Live capture</div>
        </div>
      </div>

      {/* SCORE CARDS */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
        {scoreList.map(([label, val, Icon]) => (
          <div key={label} className="p-5 rounded-xl bg-white border border-black/5 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs uppercase tracking-wider text-black/40 font-semibold">{label}</div>
              <Icon className="w-4 h-4 text-black/30" />
            </div>
            <div className="flex items-baseline gap-1 mb-2"><span className="text-3xl font-bold tabular-nums" style={{color:NAVY}}>{val ?? '–'}</span><span className="text-sm text-black/30">/100</span></div>
            <div className="h-1.5 bg-black/5 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${val||0}%`, background: (val||0) >= 80 ? '#10b981' : (val||0) >= 60 ? ACCENT : '#f97316' }} /></div>
            {a.score_explanations?.[label.toLowerCase().replace(' ', '_')] && <div className="text-xs text-black/50 mt-3 leading-relaxed">{a.score_explanations[label.toLowerCase().replace(' ', '_')]}</div>}
          </div>
        ))}
      </div>

      {/* KEY PROBLEMS */}
      <Section title="Key Problems Detected" icon={AlertTriangle} subtitle="Ranked by business impact">
        <div className="grid md:grid-cols-2 gap-3">
          {(a.key_problems || []).map((p, i) => {
            const c = severityColor(p.severity)
            return (
              <div key={i} className="p-5 rounded-xl bg-white border border-black/5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-semibold text-[15px]" style={{color:NAVY}}>{p.title}</h3>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider whitespace-nowrap" style={{ background: c.bg, color: c.text }}>{p.severity}</span>
                </div>
                <p className="text-sm text-black/60 mb-2">{p.impact}</p>
                <p className="text-xs text-black/40 italic">Why it matters: {p.why_it_matters}</p>
              </div>
            )
          })}
        </div>
      </Section>

      {/* ANALYSIS GRID */}
      <Section title="UX Analysis" icon={Eye}>
        <AnalysisBlock data={a.ux_analysis} />
      </Section>
      <Section title="Conversion Analysis" icon={MousePointerClick}>
        <div className="bg-white rounded-xl border border-black/5 p-6 space-y-4">
          <div><div className="text-xs uppercase tracking-wider text-black/40 mb-1">CTA Assessment</div><p className="text-sm text-black/70">{a.conversion_analysis?.cta_assessment}</p></div>
          <List label="Friction Points" items={a.conversion_analysis?.friction_points} color="#f97316" />
          <List label="⚠️ Conversion Leak Detection" items={a.conversion_analysis?.leak_detection} color="#dc2626" />
          <List label="Recommendations" items={a.conversion_analysis?.recommendations} color="#10b981" />
        </div>
      </Section>
      <Section title="Mobile Experience" icon={Smartphone}>
        <div className="bg-white rounded-xl border border-black/5 p-6 space-y-4">
          <p className="text-sm text-black/70">{a.mobile_experience?.assessment}</p>
          <List label="Issues" items={a.mobile_experience?.issues} color="#f97316" />
          <List label="Recommendations" items={a.mobile_experience?.recommendations} color="#10b981" />
        </div>
      </Section>
      <Section title="Branding & Trust" icon={ShieldCheck}>
        <div className="bg-white rounded-xl border border-black/5 p-6 space-y-4">
          <p className="text-sm text-black/70">{a.branding_trust?.perception}</p>
          <div className="grid md:grid-cols-2 gap-4">
            <List label="Trust Signals Present" items={a.branding_trust?.trust_signals_present} color="#10b981" />
            <List label="Missing Trust Signals" items={a.branding_trust?.trust_signals_missing} color="#dc2626" />
          </div>
          <List label="Recommendations" items={a.branding_trust?.recommendations} color={ACCENT} />
        </div>
      </Section>

      {/* AI REDESIGN */}
      <Section title="AI Redesign Suggestions" icon={Sparkles} subtitle="Section-by-section strategic improvements">
        <div className="grid md:grid-cols-2 gap-3">
          {(a.ai_redesign_suggestions || []).map((r, i) => (
            <div key={i} className="rounded-xl border border-black/5 bg-gradient-to-br from-white to-amber-50/30 p-5">
              <div className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{color:ACCENT}}>{r.section}</div>
              <div className="text-xs text-black/40 mb-1">CURRENT</div>
              <p className="text-sm text-black/70 mb-3">{r.current}</p>
              <div className="text-xs font-semibold mb-1" style={{color:NAVY}}>REDESIGN →</div>
              <p className="text-sm font-medium" style={{color:NAVY}}>{r.redesign}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* PREDICTED IMPACT */}
      <Section title="Predicted Impact" icon={LineChart}>
        <div className="rounded-2xl bg-gradient-to-br from-[#0a1a2f] to-[#1e3a5f] text-white p-8">
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div><div className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Conversion Lift</div><div className="text-4xl font-bold" style={{color:ACCENT}}>{a.predicted_impact?.conversion_lift_estimate || '—'}</div></div>
            <div><div className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Trust Perception</div><div className="text-lg font-semibold">{a.predicted_impact?.trust_perception}</div></div>
            <div><div className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Timeline</div><div className="text-lg font-semibold">{a.predicted_impact?.timeline}</div></div>
          </div>
          <p className="text-sm opacity-90 leading-relaxed">{a.predicted_impact?.narrative}</p>
        </div>
      </Section>

      {/* CHECKLIST */}
      <Section title="Website Improvement Checklist" icon={CheckCircle2}>
        <div className="bg-white rounded-xl border border-black/5 p-6 space-y-2">
          {(a.checklist || []).map((c, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-black/[0.02]">
              <div className="w-5 h-5 rounded-md border-2 border-black/15 shrink-0" />
              <span className="text-sm flex-1">{c.task}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider" style={{ background: c.priority === 'now' ? '#fee2e2' : c.priority === 'soon' ? '#fef3c7' : '#dcfce7', color: c.priority === 'now' ? '#991b1b' : c.priority === 'soon' ? '#854d0e' : '#166534' }}>{c.priority}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <div className="mt-12 rounded-2xl border border-black/10 p-10 text-center bg-gradient-to-b from-white to-amber-50/40">
        <h2 className="text-3xl font-bold mb-3">Ready to implement these improvements?</h2>
        <p className="text-black/60 mb-6 max-w-xl mx-auto">Get a professional redesign or strategy call from our team to turn this audit into measurable growth.</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button className="px-6 py-3 rounded-xl bg-[#0a1a2f] text-white font-semibold flex items-center gap-2"><Calendar className="w-4 h-4" /> Book Strategy Call</button>
          <button className="px-6 py-3 rounded-xl text-[#0a1a2f] font-semibold border border-[#0a1a2f]/15 flex items-center gap-2" style={{ background: ACCENT }}><Sparkles className="w-4 h-4" /> Get Professional Redesign</button>
          <a href={`/api/audit/${data.id}/pdf`} className="px-6 py-3 rounded-xl font-semibold border border-black/10 flex items-center gap-2 bg-white hover:bg-black/5"><FileDown className="w-4 h-4" /> Download Full Report</a>
        </div>

        {/* Share Link */}
        <div className="mt-8 max-w-xl mx-auto">
          <div className="text-xs uppercase tracking-wider text-black/40 mb-2 font-semibold">Share This Audit</div>
          <div className="flex gap-2 p-2 rounded-xl bg-white border border-black/10">
            <input readOnly value={shareLink} className="flex-1 px-3 py-2 text-sm bg-transparent outline-none font-mono text-black/60" onFocus={(e) => e.target.select()} />
            <button onClick={copyShare} className="px-4 py-2 rounded-lg bg-[#0a1a2f] text-white text-sm font-semibold flex items-center gap-1.5 hover:bg-black transition">{copied ? <><Check className="w-4 h-4" /> Copied</> : <><Share2 className="w-4 h-4" /> Copy link</>}</button>
          </div>
          <div className="text-[11px] text-black/40 mt-2">Anyone with this link can view the audit (no login required).</div>
        </div>
      </div>
    </div>
  )
}

const Section = ({ title, icon: Icon, subtitle, children }) => (
  <section className="mb-10">
    <div className="flex items-baseline justify-between mb-4">
      <div className="flex items-center gap-2"><Icon className="w-5 h-5" style={{color:ACCENT}} /><h2 className="text-xl font-bold tracking-tight" style={{color:NAVY}}>{title}</h2></div>
      {subtitle && <span className="text-xs text-black/40">{subtitle}</span>}
    </div>
    {children}
  </section>
)
const AnalysisBlock = ({ data }) => (
  <div className="grid md:grid-cols-3 gap-3">
    <ColBlock title="Strengths" items={data?.strengths} color="#10b981" />
    <ColBlock title="Issues" items={data?.issues} color="#dc2626" />
    <ColBlock title="Recommendations" items={data?.recommendations} color={ACCENT} />
  </div>
)
const ColBlock = ({ title, items = [], color }) => (
  <div className="bg-white rounded-xl border border-black/5 p-5">
    <div className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color }}>{title}</div>
    <ul className="space-y-2">
      {(items || []).map((t, i) => (
        <li key={i} className="text-sm text-black/70 flex gap-2"><span className="w-1 h-1 rounded-full mt-2 shrink-0" style={{ background: color }} /><span>{t}</span></li>
      ))}
    </ul>
  </div>
)
const List = ({ label, items = [], color }) => (
  <div>
    <div className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color }}>{label}</div>
    <ul className="space-y-1.5">
      {(items || []).map((t, i) => (
        <li key={i} className="text-sm text-black/70 flex gap-2"><span className="w-1 h-1 rounded-full mt-2 shrink-0" style={{ background: color }} /><span>{t}</span></li>
      ))}
    </ul>
  </div>
)

const features = [
  { icon: Eye, title: 'UX Analysis', desc: 'AI evaluates visual hierarchy, layout, spacing, typography, and user flow like a senior UX strategist.' },
  { icon: MousePointerClick, title: 'Conversion Optimization', desc: 'CRO-level scoring of CTAs, friction points, and value proposition clarity.' },
  { icon: Smartphone, title: 'Mobile Experience', desc: 'Responsive layout, tap targets, and mobile-first heuristics analyzed in detail.' },
  { icon: ShieldCheck, title: 'Trust & Branding', desc: 'Trust signal detection, brand consistency, and perceived professionalism scoring.' },
  { icon: Gauge, title: 'Performance Insights', desc: 'Performance indicators, asset weight, and rendering signals reviewed.' },
  { icon: Sparkles, title: 'AI Redesign Suggestions', desc: 'Section-by-section redesign recommendations with strategic intent.' },
  { icon: Trophy, title: 'Competitor Benchmarking', desc: 'See how you stack up against the best in your category.' },
  { icon: Target, title: 'Conversion Leak Detection', desc: 'Spot exactly where visitors lose trust and abandon the experience.' },
]

function App() {
  const [state, setState] = useState({ mode: 'idle', data: null, error: '', url: '' })
  const auditRef = useRef(null)
  const featRef = useRef(null), howRef = useRef(null), priceRef = useRef(null), faqRef = useRef(null)
  const refs = { audit: auditRef, features: featRef, how: howRef, pricing: priceRef, faq: faqRef }
  const onScrollTo = (k) => refs[k]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const runAudit = async (url) => {
    setState({ mode: 'loading', data: null, error: '', url })
    try {
      const r = await fetch('/api/audit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) })
      const j = await r.json()
      if (!r.ok) throw new Error(j.error || 'Audit failed')
      setState({ mode: 'results', data: j, error: '', url })
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100)
    } catch (e) {
      setState({ mode: 'idle', data: null, error: e.message || 'Something went wrong', url })
    }
  }

  if (state.mode === 'loading') return (<><Navbar onScrollTo={onScrollTo} /><div className="pt-24"><LoadingState url={state.url} /></div></>)
  if (state.mode === 'results' && state.data) return (<><Navbar onScrollTo={onScrollTo} /><div className="pt-24"><AuditResults data={state.data} onReset={() => setState({ mode: 'idle', data: null, error: '', url: '' })} /></div></>)

  return (
    <div className="min-h-screen scroll-smooth-y">
      <Navbar onScrollTo={onScrollTo} />

      {/* HERO */}
      <section ref={auditRef} className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-20 -left-20 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: ACCENT }} />
        <div className="absolute top-60 right-0 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: NAVY }} />
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 text-xs font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: ACCENT }} />
                AI Website Growth Intelligence Platform
              </div>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-5">
                Your Website Might Be <span className="gradient-text">Losing Customers</span> Without You Realizing It.
              </h1>
              <p className="text-lg text-black/60 mb-8 max-w-xl leading-relaxed">
                AI-powered UX, conversion, and trust audits designed to help businesses improve digital performance — in under 60 seconds.
              </p>
              <UrlForm onAudit={runAudit} loading={false} error={state.error} />
            </div>
            <div className="hidden lg:block"><HeroDashboardPreview /></div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-10 border-y border-black/5 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <Stat label="Websites Analyzed" value="12,840+" />
            <Stat label="Improvements Generated" value="116,400+" />
            <Stat label="Avg Conversion Lift" value="+27%" />
            <Stat label="Agencies & Brands" value="420+" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section ref={featRef} className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{color:ACCENT}}>Features</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Expert-level analysis. Zero fluff.</h2>
            <p className="text-lg text-black/60">Every audit feels like a $5K consultant report — strategic, specific, and actionable.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f) => (
              <div key={f.title} className="group p-6 rounded-2xl bg-white border border-black/5 hover:border-black/20 hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition" style={{ background: `${ACCENT}1a`, color: ACCENT }}><f.icon className="w-5 h-5" /></div>
                <h3 className="font-semibold text-[15px] mb-2" style={{color:NAVY}}>{f.title}</h3>
                <p className="text-sm text-black/55 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section ref={howRef} className="py-24 px-6 bg-[#0a1a2f] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark opacity-30" />
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{color:ACCENT}}>How it works</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">From URL to insight — in under 60 seconds.</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: '01', t: 'Enter your website', d: 'Paste any URL — public site, landing page, or product page.' },
              { n: '02', t: 'AI scans UX & structure', d: 'Vision model + structural analysis evaluate 15+ dimensions.' },
              { n: '03', t: 'Get actionable insights', d: 'Expert recommendations, not generic AI filler.' },
              { n: '04', t: 'Improve conversions & trust', d: 'Follow the checklist or book a strategy call.' },
            ].map((s, i) => (
              <div key={i} className="relative">
                <div className="text-5xl font-bold mb-3" style={{color:ACCENT}}>{s.n}</div>
                <h3 className="font-semibold text-lg mb-2">{s.t}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{s.d}</p>
                {i < 3 && <ChevronRight className="hidden md:block absolute top-4 -right-3 w-6 h-6 text-white/20" />}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button onClick={() => onScrollTo('audit')} className="px-7 py-3.5 rounded-xl font-semibold text-[#0a1a2f] inline-flex items-center gap-2" style={{ background: ACCENT }}>Try It Now — Free <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section ref={priceRef} className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{color:ACCENT}}>Pricing</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Simple pricing. Premium output.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            <PriceCard name="Free" price="$0" cta="Start Free Audit" features={['1 audit / month','Overall score + 4 categories','Top 5 recommendations','PDF export']} />
            <PriceCard name="Pro" price="$49" priceSub="/mo" highlight cta="Start Pro Trial" features={['25 audits / month','Full 7-dimension scoring','AI redesign suggestions','Competitor benchmarking','Conversion leak detection','Priority support']} />
            <PriceCard name="Agency" price="$199" priceSub="/mo" cta="Contact Sales" features={['Unlimited audits','Team & client access','White-label reports','API access','Heatmap simulation','Dedicated CSM']} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section ref={faqRef} className="py-24 px-6 bg-white border-t border-black/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12"><h2 className="text-4xl font-bold tracking-tight">FAQ</h2></div>
          <div className="space-y-3">
            {[
              ['How long does an audit take?', 'Most audits complete in 25-45 seconds. Complex sites may take up to 60 seconds.'],
              ['What does the AI analyze?', 'Our AI vision model evaluates 15+ dimensions: layout, hierarchy, CTAs, trust signals, branding, mobile readiness, and more — just like a senior UX/CRO consultant would.'],
              ['Is it free?', 'Yes. Your first audit is fully free. No signup required.'],
              ['How accurate is the scoring?', 'Scores are calibrated against industry benchmarks. The qualitative analysis is what drives real value — strategic, specific recommendations.'],
            ].map(([q,a],i) => (
              <details key={i} className="group p-5 rounded-xl border border-black/5 bg-white">
                <summary className="flex items-center justify-between cursor-pointer font-semibold">{q}<ChevronRight className="w-4 h-4 group-open:rotate-90 transition" /></summary>
                <p className="mt-3 text-sm text-black/60 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-black/5 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2"><img src={LOGO} className="h-7 w-7 rounded object-contain bg-[#0a1a2f]" alt="" /><span className="text-sm font-bold">WEBASTRA<span style={{color:ACCENT}}>.</span></span><span className="text-xs text-black/40 ml-2">Out of the world.</span></div>
          <div className="text-xs text-black/40">© {new Date().getFullYear()} Webastra. AI Website Growth Intelligence.</div>
        </div>
      </footer>
    </div>
  )
}

const Stat = ({ label, value }) => (
  <div><div className="text-3xl md:text-4xl font-bold tracking-tight" style={{color:NAVY}}>{value}</div><div className="text-xs uppercase tracking-wider text-black/40 mt-1">{label}</div></div>
)
const PriceCard = ({ name, price, priceSub, features, cta, highlight }) => (
  <div className={`relative p-7 rounded-2xl border ${highlight ? 'border-[#0a1a2f] shadow-[0_20px_50px_-20px_rgba(10,26,47,0.4)] bg-[#0a1a2f] text-white' : 'border-black/10 bg-white'}`}>
    {highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#0a1a2f]" style={{background:ACCENT}}>Most Popular</div>}
    <div className="text-sm font-semibold uppercase tracking-wider opacity-70 mb-2">{name}</div>
    <div className="flex items-baseline gap-1 mb-6"><span className="text-5xl font-bold">{price}</span>{priceSub && <span className="opacity-60">{priceSub}</span>}</div>
    <ul className="space-y-2.5 mb-6">
      {features.map((f) => (<li key={f} className="flex items-start gap-2 text-sm"><CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{color: highlight ? ACCENT : '#10b981'}} /><span className={highlight ? 'opacity-90' : 'text-black/70'}>{f}</span></li>))}
    </ul>
    <button className={`w-full py-3 rounded-xl font-semibold text-sm transition ${highlight ? 'text-[#0a1a2f]' : 'bg-[#0a1a2f] text-white hover:bg-black'}`} style={highlight ? {background:ACCENT} : {}}>{cta}</button>
  </div>
)

export default App
