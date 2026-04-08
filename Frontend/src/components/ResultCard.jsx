// ResultCard.jsx — displays prediction result with confidence bar
import React, { useEffect, useState } from 'react';

/**
 * ResultCard
 * Props:
 *   result — { disease: string, confidence: number (0–1) }
 */
export default function ResultCard({ result }) {
  const [barReady, setBarReady] = useState(false);

  // Slight delay so the CSS width animation fires after mount
  useEffect(() => {
    const t = setTimeout(() => setBarReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  const pct     = Math.round(result.confidence * 100);
  const tier    = pct >= 80 ? 'high' : pct >= 50 ? 'medium' : 'low';
  const labels  = { high: 'High confidence', medium: 'Moderate', low: 'Low confidence' };

  /* ── Severity risk tag ────────────────────────────────────────── */
  const riskMeta = getRiskMeta(result.disease);

  return (
    <div className="fade-up fade-up-1 glass-card rounded-2xl overflow-hidden">

      {/* ── Top accent bar ────────────────────────────────────────── */}
      <div
        className={`h-0.5 w-full ${tier === 'high' ? 'bar-high' : tier === 'medium' ? 'bar-medium' : 'bar-low'}`}
        style={{ '--progress-width': `${pct}%` }}
      />

      <div className="p-5 space-y-5">

        {/* ── Header row ──────────────────────────────────────────── */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-1">
              Prediction result
            </p>
            <h2
              className="font-display text-2xl leading-tight text-white"
              style={{ fontStyle: 'italic' }}
            >
              {result.disease}
            </h2>
          </div>

          {/* Risk badge */}
          <span
            className={[
              'flex-shrink-0 text-xs font-medium px-2.5 py-1 rounded-lg border',
              riskMeta.className,
            ].join(' ')}
          >
            {riskMeta.label}
          </span>
        </div>

        {/* ── Confidence section ───────────────────────────────────── */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-medium">Confidence score</span>
            <span className={`text-sm font-mono font-medium conf-${tier}`}>
              {pct}%
            </span>
          </div>

          {/* Track */}
          <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full progress-bar bar-${tier}`}
              style={{ '--progress-width': barReady ? `${pct}%` : '0%' }}
            />
          </div>

          {/* Tier label */}
          <p className={`text-xs mt-1.5 font-medium conf-${tier}`}>
            {labels[tier]}
          </p>
        </div>

        {/* ── Stat grid ────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-3">
          <StatBox
            label="Confidence"
            value={`${pct}%`}
            tier={tier}
          />
          <StatBox
            label="Category"
            value={riskMeta.category}
            tier="neutral"
          />
        </div>

        {/* ── Disclaimer ───────────────────────────────────────────── */}
        <div className="flex gap-2.5 p-3 rounded-xl bg-amber-500/5 border border-amber-500/15">
          <svg
            className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5"
            fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
          <p className="text-xs text-amber-300/80 leading-relaxed">
            This prediction is AI-based and <strong>not a medical diagnosis</strong>.
            Please consult a qualified dermatologist for proper evaluation and treatment.
          </p>
        </div>

      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────── */
/* Helpers                                                          */
/* ──────────────────────────────────────────────────────────────── */

function StatBox({ label, value, tier }) {
  const colorMap = {
    high:    'text-emerald-400',
    medium:  'text-amber-400',
    low:     'text-red-400',
    neutral: 'text-slate-300',
  };
  return (
    <div className="rounded-xl bg-slate-800/60 border border-slate-700/40 px-3.5 py-3">
      <p className="text-xs text-slate-500 mb-0.5">{label}</p>
      <p className={`text-sm font-medium ${colorMap[tier] ?? 'text-slate-300'}`}>{value}</p>
    </div>
  );
}

/**
 * Map disease names to risk metadata.
 * This is purely presentational — not clinical advice.
 */
function getRiskMeta(disease) {
  const map = {
    'Melanoma':                         { label: 'High Risk',   category: 'Malignant',    className: 'text-red-400 border-red-500/30 bg-red-500/10' },
    'Basal Cell Carcinoma':             { label: 'High Risk',   category: 'Malignant',    className: 'text-red-400 border-red-500/30 bg-red-500/10' },
    'Atopic Dermatitis':                { label: 'Moderate',    category: 'Inflammatory', className: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
    'Eczema':                           { label: 'Moderate',    category: 'Inflammatory', className: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
    'Psoriasis Lichen Planus':          { label: 'Moderate',    category: 'Inflammatory', className: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
    'Tinea Ringworm Candidiasis':       { label: 'Treatable',   category: 'Fungal',       className: 'text-teal-400 border-teal-500/30 bg-teal-500/10' },
    'Warts Molluscum':                  { label: 'Treatable',   category: 'Viral',        className: 'text-teal-400 border-teal-500/30 bg-teal-500/10' },
    'Benign Keratosis-like Lesions':    { label: 'Benign',      category: 'Non-cancerous',className: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
    'Melanocytic Nevi':                 { label: 'Benign',      category: 'Non-cancerous',className: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
    'Seborrheic Keratoses':             { label: 'Benign',      category: 'Non-cancerous',className: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
  };
  return map[disease] ?? { label: 'Unclassified', category: 'Unknown', className: 'text-slate-400 border-slate-600/40 bg-slate-700/20' };
}
