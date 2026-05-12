import React from 'react'
import { Document, Page, Text, View, StyleSheet, Image, Svg, Circle, G, Path } from '@react-pdf/renderer'

const NAVY = '#0a1a2f'
const NAVY_LIGHT = '#1e3a5f'
const ACCENT = '#f5a623'
const MUTED = '#6b7280'
const BORDER = '#e5e7eb'
const SUCCESS = '#10b981'
const DANGER = '#dc2626'
const ORANGE = '#f97316'

const sev = (s) => ({
  critical: { bg: '#fee2e2', text: '#991b1b' },
  high: { bg: '#ffedd5', text: '#9a3412' },
  medium: { bg: '#fef3c7', text: '#854d0e' },
  low: { bg: '#dcfce7', text: '#166534' },
}[(s || '').toLowerCase()] || { bg: '#f3f4f6', text: '#374151' })

const scoreColor = (v) => v >= 80 ? SUCCESS : v >= 60 ? ACCENT : v >= 40 ? ORANGE : DANGER

const styles = StyleSheet.create({
  page: { padding: 40, paddingBottom: 60, fontFamily: 'Helvetica', fontSize: 10, color: NAVY, backgroundColor: '#ffffff' },
  coverPage: { padding: 0, backgroundColor: NAVY, color: '#ffffff' },
  coverInner: { padding: 50, height: '100%', flexDirection: 'column', justifyContent: 'space-between' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandLogo: { width: 28, height: 28, borderRadius: 4 },
  brandName: { fontSize: 14, fontFamily: 'Helvetica-Bold', letterSpacing: 1 },
  coverHero: { marginTop: 80 },
  coverEyebrow: { fontSize: 9, color: ACCENT, letterSpacing: 3, fontFamily: 'Helvetica-Bold', marginBottom: 12 },
  coverTitle: { fontSize: 36, fontFamily: 'Helvetica-Bold', lineHeight: 1.1, marginBottom: 20, color: '#ffffff' },
  coverUrl: { fontSize: 12, color: ACCENT, marginBottom: 30, fontFamily: 'Helvetica-Oblique' },
  coverVerdict: { fontSize: 13, color: '#ffffff', opacity: 0.9, lineHeight: 1.5, maxWidth: 420 },
  coverScoreBox: { marginTop: 30, flexDirection: 'row', alignItems: 'center', gap: 30 },
  coverScoreLabel: { fontSize: 9, color: '#ffffff', opacity: 0.6, letterSpacing: 2, marginBottom: 4 },
  coverScoreNumber: { fontSize: 72, fontFamily: 'Helvetica-Bold', color: '#ffffff', lineHeight: 1 },
  coverFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 9, color: '#ffffff', opacity: 0.6 },

  pageHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: BORDER },
  pageHeaderTitle: { fontSize: 10, color: MUTED, letterSpacing: 1, fontFamily: 'Helvetica-Bold' },
  pageHeaderBrand: { flexDirection: 'row', alignItems: 'center', gap: 6, fontSize: 9, color: NAVY },
  pageHeaderLogo: { width: 14, height: 14, borderRadius: 2 },

  sectionTitle: { fontSize: 22, fontFamily: 'Helvetica-Bold', color: NAVY, marginBottom: 6 },
  sectionSubtitle: { fontSize: 10, color: MUTED, marginBottom: 16 },
  blockTitle: { fontSize: 11, fontFamily: 'Helvetica-Bold', color: NAVY, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.8 },
  bodyText: { fontSize: 10, color: '#374151', lineHeight: 1.5, marginBottom: 8 },

  scoreCard: { borderWidth: 1, borderColor: BORDER, borderRadius: 6, padding: 12, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  scoreCardNum: { fontSize: 24, fontFamily: 'Helvetica-Bold', width: 50, textAlign: 'right' },
  scoreCardBody: { flex: 1 },
  scoreCardLabel: { fontSize: 10, fontFamily: 'Helvetica-Bold', color: NAVY, marginBottom: 2 },
  scoreCardExp: { fontSize: 9, color: MUTED, lineHeight: 1.4 },

  problemCard: { borderWidth: 1, borderColor: BORDER, borderRadius: 6, padding: 12, marginBottom: 10 },
  problemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 },
  problemTitle: { fontSize: 11, fontFamily: 'Helvetica-Bold', color: NAVY, flex: 1, paddingRight: 8 },
  severityPill: { fontSize: 7, fontFamily: 'Helvetica-Bold', letterSpacing: 1, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 3 },
  problemBody: { fontSize: 9, color: '#374151', lineHeight: 1.5, marginBottom: 4 },
  problemWhy: { fontSize: 8.5, color: MUTED, fontFamily: 'Helvetica-Oblique', lineHeight: 1.4 },

  bullet: { flexDirection: 'row', marginBottom: 4, gap: 6 },
  bulletDot: { width: 3, height: 3, borderRadius: 1.5, marginTop: 5 },
  bulletText: { flex: 1, fontSize: 9.5, color: '#374151', lineHeight: 1.45 },

  threeCol: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  threeColItem: { flex: 1, borderWidth: 1, borderColor: BORDER, borderRadius: 6, padding: 10 },

  redesignCard: { borderWidth: 1, borderColor: BORDER, borderRadius: 6, padding: 12, marginBottom: 10, backgroundColor: '#fffbf3' },
  redesignSection: { fontSize: 8, fontFamily: 'Helvetica-Bold', color: ACCENT, letterSpacing: 1.5, marginBottom: 6 },
  redesignLabel: { fontSize: 8, color: MUTED, marginTop: 6, marginBottom: 2 },
  redesignText: { fontSize: 9.5, color: '#374151', lineHeight: 1.5 },

  impactBox: { backgroundColor: NAVY, color: '#ffffff', borderRadius: 6, padding: 20, marginBottom: 14 },
  impactRow: { flexDirection: 'row', gap: 20, marginBottom: 12 },
  impactItem: { flex: 1 },
  impactLabel: { fontSize: 7, color: '#ffffff', opacity: 0.6, letterSpacing: 1.5, marginBottom: 4 },
  impactBig: { fontSize: 24, color: ACCENT, fontFamily: 'Helvetica-Bold' },
  impactMed: { fontSize: 11, color: '#ffffff', fontFamily: 'Helvetica-Bold' },
  impactNarrative: { fontSize: 10, color: '#ffffff', opacity: 0.9, lineHeight: 1.5 },

  checklistRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6, borderBottomWidth: 0.5, borderBottomColor: BORDER },
  checkbox: { width: 10, height: 10, borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 2 },
  checklistTask: { flex: 1, fontSize: 9.5, color: '#374151' },
  priorityPill: { fontSize: 7, fontFamily: 'Helvetica-Bold', letterSpacing: 1, paddingHorizontal: 5, paddingVertical: 2, borderRadius: 3 },

  pageFooter: { position: 'absolute', bottom: 20, left: 40, right: 40, flexDirection: 'row', justifyContent: 'space-between', fontSize: 8, color: MUTED, borderTopWidth: 0.5, borderTopColor: BORDER, paddingTop: 8 },

  screenshotBox: { width: '100%', height: 380, borderWidth: 1, borderColor: BORDER, borderRadius: 6, overflow: 'hidden', marginBottom: 12 },
  screenshotImg: { width: '100%', height: '100%', objectFit: 'cover' },

  ctaBox: { borderWidth: 1, borderColor: ACCENT, borderRadius: 6, padding: 20, marginTop: 20, backgroundColor: '#fffbf3' },
  ctaTitle: { fontSize: 14, fontFamily: 'Helvetica-Bold', color: NAVY, marginBottom: 6 },
  ctaBody: { fontSize: 10, color: '#374151', lineHeight: 1.5, marginBottom: 8 },
})

const ScoreRingSvg = ({ value = 0, size = 140, stroke = 12 }) => {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const off = c - (value / 100) * c
  return (
    <Svg width={size} height={size}>
      <Circle cx={size/2} cy={size/2} r={r} stroke="rgba(255,255,255,0.15)" strokeWidth={stroke} fill="none" />
      <G transform={`rotate(-90 ${size/2} ${size/2})`}>
        <Circle cx={size/2} cy={size/2} r={r} stroke={ACCENT} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${c - off} ${c}`} />
      </G>
    </Svg>
  )
}

const ScoreBar = ({ value = 0, w = 100, h = 5, bg = '#eef0f3' }) => {
  const filled = Math.max(0, Math.min(100, value)) / 100 * w
  return (
    <Svg width={w} height={h}>
      <Path d={`M 0 ${h/2} L ${w} ${h/2}`} stroke={bg} strokeWidth={h} strokeLinecap="round" />
      <Path d={`M 0 ${h/2} L ${filled} ${h/2}`} stroke={scoreColor(value)} strokeWidth={h} strokeLinecap="round" />
    </Svg>
  )
}

const PageHeader = ({ section, brand }) => (
  <View style={styles.pageHeader} fixed>
    <Text style={styles.pageHeaderTitle}>{section}</Text>
    <View style={styles.pageHeaderBrand}>
      <Text style={{ fontFamily: 'Helvetica-Bold' }}>{brand || 'WEBASTRA'}</Text>
      <Text style={{ color: MUTED }}>· Growth Audit</Text>
    </View>
  </View>
)
const PageFooter = () => (
  <View style={styles.pageFooter} fixed>
    <Text>Webastra · AI Website Growth Intelligence</Text>
    <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
  </View>
)

const Bullet = ({ color, children }) => (
  <View style={styles.bullet}>
    <View style={[styles.bulletDot, { backgroundColor: color || NAVY }]} />
    <Text style={styles.bulletText}>{children}</Text>
  </View>
)

const ColBlock = ({ title, items = [], color }) => (
  <View style={styles.threeColItem}>
    <Text style={[styles.blockTitle, { color, fontSize: 9 }]}>{title}</Text>
    {items.length === 0 && <Text style={styles.bulletText}>—</Text>}
    {items.map((t, i) => <Bullet key={i} color={color}>{t}</Bullet>)}
  </View>
)

const AuditPDF = ({ data, screenshotDataUrl, logoDataUrl }) => {
  const a = data.audit || {}
  const s = a.scores || {}
  const brand = a.brand_name || (() => { try { return new URL(data.url).hostname } catch { return 'Website' } })()
  const dateStr = new Date(data.created_at || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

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
    <Document title={`Webastra Audit — ${brand}`} author="Webastra">
      {/* COVER */}
      <Page size="A4" style={styles.coverPage}>
        <View style={styles.coverInner}>
          <View style={styles.brandRow}>
            {logoDataUrl ? <Image src={logoDataUrl} style={styles.brandLogo} /> : <View style={[styles.brandLogo, { backgroundColor: ACCENT }]} />}
            <Text style={styles.brandName}>WEBASTRA<Text style={{ color: ACCENT }}>.</Text></Text>
          </View>
          <View style={styles.coverHero}>
            <Text style={styles.coverEyebrow}>WEBSITE GROWTH AUDIT</Text>
            <Text style={styles.coverTitle}>{brand}</Text>
            <Text style={styles.coverUrl}>{data.url}</Text>
            <Text style={styles.coverVerdict}>{a.one_line_verdict || 'Comprehensive AI-powered analysis of UX, conversion, trust and branding.'}</Text>
            <View style={styles.coverScoreBox}>
              <View style={{ position: 'relative', width: 140, height: 140 }}>
                <ScoreRingSvg value={s.overall || 0} size={140} stroke={12} />
                <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 36, fontFamily: 'Helvetica-Bold', color: '#ffffff' }}>{s.overall || 0}</Text>
                  <Text style={{ fontSize: 8, color: '#ffffff', opacity: 0.5, letterSpacing: 2 }}>OF 100</Text>
                </View>
              </View>
              <View>
                <Text style={styles.coverScoreLabel}>OVERALL SCORE</Text>
                <Text style={[styles.coverScoreNumber, { color: ACCENT }]}>{s.overall || 0}</Text>
                <Text style={{ fontSize: 10, color: '#ffffff', opacity: 0.7 }}>{(s.overall || 0) >= 80 ? 'Excellent' : (s.overall || 0) >= 60 ? 'Above average — room to grow' : (s.overall || 0) >= 40 ? 'Underperforming — fix urgently' : 'Critical issues detected'}</Text>
              </View>
            </View>
          </View>
          <View style={styles.coverFooter}>
            <Text>Prepared {dateStr}</Text>
            <Text>Confidential · For {brand}</Text>
          </View>
        </View>
      </Page>

      {/* EXECUTIVE SUMMARY */}
      <Page size="A4" style={styles.page}>
        <PageHeader section="EXECUTIVE SUMMARY" brand={brand.toUpperCase()} />
        <Text style={styles.sectionTitle}>Executive Summary</Text>
        <Text style={styles.sectionSubtitle}>Strategic overview of {brand}'s digital performance.</Text>
        <Text style={styles.bodyText}>{a.executive_summary || 'No summary available.'}</Text>

        <View style={{ marginTop: 18 }}>
          <Text style={styles.blockTitle}>Scorecard At-A-Glance</Text>
          {scoreList.map(([label, val, exp]) => (
            <View key={label} style={styles.scoreCard}>
              <Text style={[styles.scoreCardNum, { color: scoreColor(val || 0) }]}>{val ?? '—'}</Text>
              <View style={styles.scoreCardBody}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={styles.scoreCardLabel}>{label}</Text>
                  <ScoreBar value={val || 0} w={120} />
                </View>
                {exp && <Text style={styles.scoreCardExp}>{exp}</Text>}
              </View>
            </View>
          ))}
        </View>
        <PageFooter />
      </Page>

      {/* SCREENSHOT */}
      {screenshotDataUrl && (
        <Page size="A4" style={styles.page}>
          <PageHeader section="HOMEPAGE CAPTURE" brand={brand.toUpperCase()} />
          <Text style={styles.sectionTitle}>Live Capture</Text>
          <Text style={styles.sectionSubtitle}>Snapshot of {data.url} taken on {dateStr}.</Text>
          <View style={styles.screenshotBox}>
            <Image src={screenshotDataUrl} style={styles.screenshotImg} />
          </View>
          <Text style={styles.bodyText}>The analysis below is based on this visual, the page's structural metadata, and Webastra's proprietary growth heuristics.</Text>
          <PageFooter />
        </Page>
      )}

      {/* KEY PROBLEMS */}
      <Page size="A4" style={styles.page}>
        <PageHeader section="KEY PROBLEMS" brand={brand.toUpperCase()} />
        <Text style={styles.sectionTitle}>Key Problems Detected</Text>
        <Text style={styles.sectionSubtitle}>Ranked by business impact. Address critical & high-severity issues first.</Text>
        {(a.key_problems || []).map((p, i) => {
          const c = sev(p.severity)
          return (
            <View key={i} style={styles.problemCard} wrap={false}>
              <View style={styles.problemHeader}>
                <Text style={styles.problemTitle}>{i + 1}. {p.title}</Text>
                <Text style={[styles.severityPill, { backgroundColor: c.bg, color: c.text }]}>{(p.severity || '').toUpperCase()}</Text>
              </View>
              <Text style={styles.problemBody}>{p.impact}</Text>
              <Text style={styles.problemWhy}>Why it matters: {p.why_it_matters}</Text>
            </View>
          )
        })}
        <PageFooter />
      </Page>

      {/* UX ANALYSIS */}
      <Page size="A4" style={styles.page}>
        <PageHeader section="UX ANALYSIS" brand={brand.toUpperCase()} />
        <Text style={styles.sectionTitle}>UX Analysis</Text>
        <Text style={styles.sectionSubtitle}>Visual hierarchy, layout, typography, and user flow.</Text>
        <View style={styles.threeCol}>
          <ColBlock title="STRENGTHS" items={a.ux_analysis?.strengths} color={SUCCESS} />
          <ColBlock title="ISSUES" items={a.ux_analysis?.issues} color={DANGER} />
          <ColBlock title="RECOMMENDATIONS" items={a.ux_analysis?.recommendations} color={ACCENT} />
        </View>

        <Text style={styles.sectionTitle}>Conversion Analysis</Text>
        <Text style={styles.sectionSubtitle}>CTA strength, friction points, and conversion leaks.</Text>
        <Text style={styles.blockTitle}>CTA Assessment</Text>
        <Text style={styles.bodyText}>{a.conversion_analysis?.cta_assessment || '—'}</Text>

        <View style={{ marginTop: 10 }}>
          <Text style={styles.blockTitle}>Friction Points</Text>
          {(a.conversion_analysis?.friction_points || []).map((t, i) => <Bullet key={i} color={ORANGE}>{t}</Bullet>)}
        </View>
        <View style={{ marginTop: 10 }}>
          <Text style={[styles.blockTitle, { color: DANGER }]}>Conversion Leak Detection</Text>
          {(a.conversion_analysis?.leak_detection || []).map((t, i) => <Bullet key={i} color={DANGER}>{t}</Bullet>)}
        </View>
        <View style={{ marginTop: 10 }}>
          <Text style={[styles.blockTitle, { color: SUCCESS }]}>Recommendations</Text>
          {(a.conversion_analysis?.recommendations || []).map((t, i) => <Bullet key={i} color={SUCCESS}>{t}</Bullet>)}
        </View>
        <PageFooter />
      </Page>

      {/* MOBILE + BRANDING */}
      <Page size="A4" style={styles.page}>
        <PageHeader section="MOBILE & BRANDING" brand={brand.toUpperCase()} />
        <Text style={styles.sectionTitle}>Mobile Experience</Text>
        <Text style={styles.bodyText}>{a.mobile_experience?.assessment || '—'}</Text>
        <Text style={[styles.blockTitle, { marginTop: 8 }]}>Issues</Text>
        {(a.mobile_experience?.issues || []).map((t, i) => <Bullet key={i} color={ORANGE}>{t}</Bullet>)}
        <Text style={[styles.blockTitle, { marginTop: 8, color: SUCCESS }]}>Recommendations</Text>
        {(a.mobile_experience?.recommendations || []).map((t, i) => <Bullet key={i} color={SUCCESS}>{t}</Bullet>)}

        <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Branding & Trust</Text>
        <Text style={styles.bodyText}>{a.branding_trust?.perception || '—'}</Text>
        <View style={{ flexDirection: 'row', gap: 14, marginTop: 8 }}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.blockTitle, { color: SUCCESS }]}>Trust Signals Present</Text>
            {(a.branding_trust?.trust_signals_present || []).map((t, i) => <Bullet key={i} color={SUCCESS}>{t}</Bullet>)}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.blockTitle, { color: DANGER }]}>Missing Trust Signals</Text>
            {(a.branding_trust?.trust_signals_missing || []).map((t, i) => <Bullet key={i} color={DANGER}>{t}</Bullet>)}
          </View>
        </View>
        <Text style={[styles.blockTitle, { marginTop: 10, color: ACCENT }]}>Recommendations</Text>
        {(a.branding_trust?.recommendations || []).map((t, i) => <Bullet key={i} color={ACCENT}>{t}</Bullet>)}
        <PageFooter />
      </Page>

      {/* AI REDESIGN */}
      <Page size="A4" style={styles.page}>
        <PageHeader section="AI REDESIGN SUGGESTIONS" brand={brand.toUpperCase()} />
        <Text style={styles.sectionTitle}>AI Redesign Suggestions</Text>
        <Text style={styles.sectionSubtitle}>Section-by-section strategic redesign direction.</Text>
        {(a.ai_redesign_suggestions || []).map((r, i) => (
          <View key={i} style={styles.redesignCard} wrap={false}>
            <Text style={styles.redesignSection}>{(r.section || '').toUpperCase()}</Text>
            <Text style={styles.redesignLabel}>CURRENT</Text>
            <Text style={styles.redesignText}>{r.current}</Text>
            <Text style={styles.redesignLabel}>REDESIGN →</Text>
            <Text style={[styles.redesignText, { fontFamily: 'Helvetica-Bold', color: NAVY }]}>{r.redesign}</Text>
          </View>
        ))}
        <PageFooter />
      </Page>

      {/* PREDICTED IMPACT + CHECKLIST */}
      <Page size="A4" style={styles.page}>
        <PageHeader section="PREDICTED IMPACT" brand={brand.toUpperCase()} />
        <Text style={styles.sectionTitle}>Predicted Impact</Text>
        <Text style={styles.sectionSubtitle}>What improving these areas could deliver.</Text>
        <View style={styles.impactBox}>
          <View style={styles.impactRow}>
            <View style={styles.impactItem}>
              <Text style={styles.impactLabel}>CONVERSION LIFT</Text>
              <Text style={styles.impactBig}>{a.predicted_impact?.conversion_lift_estimate || '—'}</Text>
            </View>
            <View style={styles.impactItem}>
              <Text style={styles.impactLabel}>TRUST PERCEPTION</Text>
              <Text style={styles.impactMed}>{a.predicted_impact?.trust_perception || '—'}</Text>
            </View>
            <View style={styles.impactItem}>
              <Text style={styles.impactLabel}>TIMELINE</Text>
              <Text style={styles.impactMed}>{a.predicted_impact?.timeline || '—'}</Text>
            </View>
          </View>
          <Text style={styles.impactNarrative}>{a.predicted_impact?.narrative || ''}</Text>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 20, fontSize: 18 }]}>Improvement Checklist</Text>
        <Text style={styles.sectionSubtitle}>Prioritized action items. Tackle "now" first.</Text>
        {(a.checklist || []).map((c, i) => {
          const pc = c.priority === 'now' ? { backgroundColor: '#fee2e2', color: '#991b1b' } : c.priority === 'soon' ? { backgroundColor: '#fef3c7', color: '#854d0e' } : { backgroundColor: '#dcfce7', color: '#166534' }
          return (
            <View key={i} style={styles.checklistRow}>
              <View style={styles.checkbox} />
              <Text style={styles.checklistTask}>{c.task}</Text>
              <Text style={[styles.priorityPill, pc]}>{(c.priority || '').toUpperCase()}</Text>
            </View>
          )
        })}

        <View style={styles.ctaBox}>
          <Text style={styles.ctaTitle}>Ready to implement these improvements?</Text>
          <Text style={styles.ctaBody}>Webastra's team can deliver a professional redesign or strategy call to turn this audit into measurable growth. Book a session to discuss prioritization and execution.</Text>
          <Text style={[styles.redesignText, { color: ACCENT, fontFamily: 'Helvetica-Bold' }]}>→ Book a Strategy Call at webastra.app</Text>
        </View>
        <PageFooter />
      </Page>
    </Document>
  )
}

export default AuditPDF
