'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

const ACCENT = '#f5a623'
const NAVY = '#0a1a2f'
const LOGO = 'https://customer-assets.emergentagent.com/job_44da1fea-cc99-455d-8aea-eb3976382e0b/artifacts/7fnruj2a_WA-Logo.png'

const scoreColor = (v) => v >= 80 ? '#10b981' : v >= 60 ? ACCENT : v >= 40 ? '#f97316' : '#ef4444'
const sevColor = (s) => ({
  critical: { bg: '#fee2e2', text: '#991b1b' },
  high: { bg: '#ffedd5', text: '#9a3412' },
  medium: { bg: '#fef3c7', text: '#854d0e' },
  low: { bg: '#dcfce7', text: '#166534' },
}[(s || '').toLowerCase()] || { bg: '#f3f4f6', text: '#374151' })

const ScoreRing = ({ value = 0, size = 140, stroke = 12 }) => {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const off = c - (value / 100) * c
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} stroke="rgba(255,255,255,0.12)" strokeWidth={stroke} fill="none" />
        <circle cx={size/2} cy={size/2} r={r} stroke={ACCENT} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} style={{ transition: 'stroke-dashoffset 1.4s ease-out' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <div className="text-4xl font-bold tabular-nums">{Math.round(value)}</div>
        <div className="text-[10px] uppercase tracking-wider text-white/50">of 100</div>
      </div>
    </div>
  )
}

export default function SharePage() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    let cancelled = false
    fetch(`/api/audit/${id}`).then(r => r.json()).then(j => {
      if (cancelled) return
      if (j.error) setErr(j.error); else setData(j)
    }).catch(e => setErr(String(e)))
    return () => { cancelled = true }
  }, [id])

  if (err) return <div className="min-h-screen flex items-center justify-center text-center"><div><div className="text-2xl font-bold mb-2">Audit not found</div><div className="text-sm text-black/50">{err}</div><a href="/" className="mt-4 inline-block text-[#f5a623] font-medium">← Run a new audit</a></div></div>
  if (!data) return <div className="min-h-screen flex items-center justify-center"><div className="animate-pulse text-black/40">Loading audit…</div></div>

  const a = data.audit || {}
  const s = a.scores || {}
  const brand = a.brand_name || new URL(data.url).hostname

  const scoreList = [
    ['UX', s.ux, a.score_explanations?.ux],
    ['Conversion', s.conversion, a.score_explanations?.conversion],
    ['Trust', s.trust, a.score_explanations?.trust],
    ['Mobile', s.mobile, a.score_explanations?.mobile],
    ['Performance', s.performance, a.score_explanations?.performance],
    ['Accessibility', s.accessibility, a.score_explanations?.accessibility],
    ['Brand Clarity', s.brand_clarity, a.score_explanations?.brand_clarity],
  ]

  return (
    <div className="min-h-screen bg-white text-[#0a1a2f]">
      {/* TOP BAR */}
      <header className="border-b border-black/5 sticky top-0 bg-white/80 backdrop-blur z-50">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <img src={LOGO} className="h-7 w-7 rounded object-contain bg-[#0a1a2f]" alt="" />
            <span className="font-bold text-sm tracking-tight">WEBASTRA<span style={{color:ACCENT}}>.</span></span>
          </a>
          <div className="flex items-center gap-2">
            <a href={`/api/audit/${id}/pdf`} className="px-3.5 py-1.5 text-xs font-semibold rounded-md border border-black/10 hover:bg-black/5 transition">Download PDF</a>
            <a href="/" className="px-3.5 py-1.5 text-xs font-semibold rounded-md bg-[#0a1a2f] text-white">Run Your Audit</a>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* HERO */}
        <div className="mb-6">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2" style={{color:ACCENT}}>Webastra Growth Audit</div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{brand}</h1>
          <a href={data.url} target="_blank" rel="noreferrer" className="text-sm text-black/40 hover:text-[#f5a623] font-mono">{new URL(data.url).hostname} ↗</a>
          <p className="text-lg italic text-black/60 mt-3 max-w-3xl">"{a.one_line_verdict}"</p>
        </div>

        {/* Score + Screenshot */}
        <div className="grid md:grid-cols-12 gap-5 mb-8">
          <div className="md:col-span-5 rounded-2xl bg-gradient-to-br from-[#0a1a2f] to-[#1e3a5f] text-white p-7 relative overflow-hidden">
            <div className="text-[10px] uppercase tracking-[0.25em] opacity-60 mb-3">Overall Score</div>
            <div className="flex items-center gap-6">
              <ScoreRing value={s.overall || 0} size={130} stroke={12} />
              <div>
                <div className="text-6xl font-bold tabular-nums" style={{color:ACCENT}}>{s.overall || 0}</div>
                <div className="text-xs opacity-70">{(s.overall || 0) >= 80 ? 'Excellent' : (s.overall || 0) >= 60 ? 'Above average' : (s.overall || 0) >= 40 ? 'Underperforming' : 'Critical'}</div>
              </div>
            </div>
            <div className="text-sm leading-relaxed opacity-90 mt-5">{a.executive_summary}</div>
          </div>
          <div className="md:col-span-7 rounded-2xl overflow-hidden border border-black/5 bg-black/5 min-h-[280px]">
            <img src={data.screenshot_url} alt="" className="w-full h-full object-cover object-top" onError={(e) => e.target.style.display = 'none'} />
          </div>
        </div>

        {/* Scorecards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {scoreList.map(([label, val, exp]) => (
            <div key={label} className="p-4 rounded-xl bg-white border border-black/5">
              <div className="text-[10px] uppercase tracking-wider text-black/40 font-semibold mb-2">{label}</div>
              <div className="text-2xl font-bold tabular-nums" style={{color:NAVY}}>{val ?? '—'}<span className="text-xs text-black/30">/100</span></div>
              <div className="h-1.5 bg-black/5 rounded-full mt-2 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${val||0}%`, background: scoreColor(val||0) }} /></div>
              {exp && <div className="text-[11px] text-black/50 mt-2 leading-snug">{exp}</div>}
            </div>
          ))}
        </div>

        {/* Key Problems */}
        <Section title="Key Problems Detected">
          <div className="grid md:grid-cols-2 gap-3">
            {(a.key_problems || []).map((p, i) => {
              const c = sevColor(p.severity)
              return (
                <div key={i} className="p-5 rounded-xl bg-white border border-black/5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-[15px]">{p.title}</h3>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider" style={{ background: c.bg, color: c.text }}>{p.severity}</span>
                  </div>
                  <p className="text-sm text-black/60 mb-2">{p.impact}</p>
                  <p className="text-xs text-black/40 italic">Why: {p.why_it_matters}</p>
                </div>
              )
            })}
          </div>
        </Section>

        {/* AI Redesign */}
        <Section title="AI Redesign Suggestions">
          <div className="grid md:grid-cols-2 gap-3">
            {(a.ai_redesign_suggestions || []).map((r, i) => (
              <div key={i} className="rounded-xl border border-black/5 bg-gradient-to-br from-white to-amber-50/40 p-5">
                <div className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{color:ACCENT}}>{r.section}</div>
                <div className="text-xs text-black/40 mb-1">CURRENT</div>
                <p className="text-sm text-black/70 mb-3">{r.current}</p>
                <div className="text-xs font-semibold mb-1">REDESIGN →</div>
                <p className="text-sm font-medium">{r.redesign}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Predicted Impact */}
        <Section title="Predicted Impact">
          <div className="rounded-2xl bg-gradient-to-br from-[#0a1a2f] to-[#1e3a5f] text-white p-7">
            <div className="grid md:grid-cols-3 gap-5 mb-5">
              <div><div className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Conversion Lift</div><div className="text-3xl font-bold" style={{color:ACCENT}}>{a.predicted_impact?.conversion_lift_estimate || '—'}</div></div>
              <div><div className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Trust Perception</div><div className="text-base font-semibold">{a.predicted_impact?.trust_perception}</div></div>
              <div><div className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Timeline</div><div className="text-base font-semibold">{a.predicted_impact?.timeline}</div></div>
            </div>
            <p className="text-sm opacity-90 leading-relaxed">{a.predicted_impact?.narrative}</p>
          </div>
        </Section>

        {/* CTA */}
        <div className="rounded-2xl border border-black/10 p-8 text-center bg-gradient-to-b from-white to-amber-50/40">
          <h2 className="text-2xl font-bold mb-2">Want a full audit for your own site?</h2>
          <p className="text-black/60 mb-5">Get a free AI-powered Website Growth Audit in under 60 seconds.</p>
          <a href="/" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-semibold text-[#0a1a2f]" style={{background:ACCENT}}>Run My Audit →</a>
        </div>

        <footer className="mt-12 pt-6 border-t border-black/5 text-xs text-black/40 flex items-center justify-between">
          <span>Generated by Webastra · AI Website Growth Intelligence</span>
          <a href={`/api/audit/${id}/pdf`} className="hover:text-[#f5a623]">Download PDF →</a>
        </footer>
      </div>
    </div>
  )
}

const Section = ({ title, children }) => (
  <section className="mb-10">
    <h2 className="text-xl font-bold mb-4 tracking-tight">{title}</h2>
    {children}
  </section>
)
