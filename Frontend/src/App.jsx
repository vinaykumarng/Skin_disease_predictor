// App.jsx — root component, orchestrates state and API call
import React, { useState, useCallback } from 'react';
import axios from 'axios';
import UploadBox  from './components/UploadBox';
import ResultCard from './components/ResultCard';
import Loader     from './components/Loader';

// ── API config ──────────────────────────────────────────────────
const API_URL = 'http://localhost:5000/predict';

// ── App states ──────────────────────────────────────────────────
const STATE = { IDLE: 'idle', LOADING: 'loading', SUCCESS: 'success', ERROR: 'error' };

export default function App() {
  const [file,    setFile]    = useState(null);   // File object
  const [preview, setPreview] = useState(null);   // base64 data URL
  const [status,  setStatus]  = useState(STATE.IDLE);
  const [result,  setResult]  = useState(null);   // { disease, confidence }
  const [errMsg,  setErrMsg]  = useState('');

  const isLoading = status === STATE.LOADING;

  /* ── Handle file selection / clear ─────────────────────────── */
  const handleFile = useCallback((f, validationError) => {
    // Clear previous results whenever file changes
    setResult(null);
    setStatus(STATE.IDLE);
    setErrMsg('');

    if (validationError) {
      setErrMsg(validationError);
      setStatus(STATE.ERROR);
      setFile(null);
      setPreview(null);
      return;
    }

    if (!f) {
      setFile(null);
      setPreview(null);
      return;
    }

    setFile(f);
    // Generate preview URL
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  }, []);

  /* ── Reset everything ──────────────────────────────────────── */
  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setStatus(STATE.IDLE);
    setErrMsg('');
  };

  /* ── Predict ────────────────────────────────────────────────── */
  const handlePredict = async () => {
    if (!file) {
      setErrMsg('Please select an image before running the analysis.');
      setStatus(STATE.ERROR);
      return;
    }

    setStatus(STATE.LOADING);
    setResult(null);
    setErrMsg('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 30000, // 30s timeout
      });

      const data = response.data;

      // Validate response shape
      if (!data.disease || data.confidence === undefined) {
        throw new Error('Unexpected response format from server.');
      }

      setResult(data);
      setStatus(STATE.SUCCESS);

    } catch (err) {
      let message = 'Something went wrong. Please try again.';

      if (axios.isAxiosError(err)) {
        if (err.code === 'ECONNREFUSED' || err.code === 'ERR_NETWORK') {
          message = 'Cannot reach the prediction server. Make sure it is running on localhost:5000.';
        } else if (err.code === 'ECONNABORTED') {
          message = 'Request timed out. The server took too long to respond.';
        } else if (err.response) {
          const serverMsg = err.response.data?.error;
          message = serverMsg
            ? `Server error: ${serverMsg}`
            : `Server responded with status ${err.response.status}.`;
        }
      } else if (err.message) {
        message = err.message;
      }

      setErrMsg(message);
      setStatus(STATE.ERROR);
    }
  };

  /* ── Render ─────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 py-10 md:py-16">

      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="w-full max-w-md text-center mb-8 fade-up">
        {/* Logo mark */}
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 mb-4">
          <svg
            className="w-6 h-6 text-teal-400"
            fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21a48.25 48.25 0 01-8.135-.687c-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
          </svg>
        </div>

        <h1 className="font-display text-3xl md:text-4xl text-white mb-2" style={{ letterSpacing: '-0.01em' }}>
          AI Skin Disease Detector
        </h1>
        <p className="text-sm text-slate-400 max-w-xs mx-auto leading-relaxed">
          Upload a skin image for instant AI-powered dermatological analysis
        </p>
      </header>

      {/* ── Main card ──────────────────────────────────────────── */}
      <main className="w-full max-w-md space-y-4">

        {/* Upload + controls card */}
        <div className="glass-card rounded-2xl p-5 space-y-4 fade-up fade-up-1">

          {/* Section label */}
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">
              Image upload
            </p>
            {(file || status !== STATE.IDLE) && (
              <button
                onClick={handleReset}
                disabled={isLoading}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors
                           disabled:opacity-40 disabled:pointer-events-none"
              >
                ↺ Reset
              </button>
            )}
          </div>

          {/* Upload box */}
          <UploadBox
            file={file}
            preview={preview}
            onFile={handleFile}
            disabled={isLoading}
          />

          {/* Error banner */}
          {status === STATE.ERROR && errMsg && (
            <div className="fade-up flex gap-2.5 items-start p-3 rounded-xl bg-red-500/8 border border-red-500/20">
              <svg
                className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5"
                fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <p className="text-xs text-red-300 leading-relaxed">{errMsg}</p>
            </div>
          )}

          {/* Predict button */}
          <button
            onClick={handlePredict}
            disabled={!file || isLoading}
            className={[
              'btn-predict w-full py-3 rounded-xl text-sm font-medium tracking-wide',
              'transition-all duration-200',
              'flex items-center justify-center gap-2',
              !file || isLoading
                ? 'bg-slate-800/60 text-slate-500 border border-slate-700/50 cursor-not-allowed'
                : 'bg-teal-500/15 text-teal-300 border border-teal-500/30 hover:bg-teal-500/20',
            ].join(' ')}
          >
            {isLoading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                  <path className="opacity-75" fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21a48.25 48.25 0 01-8.135-.687c-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                </svg>
                Analyze Image
              </>
            )}
          </button>

        </div>

        {/* ── Loader ───────────────────────────────────────────── */}
        {isLoading && (
          <div className="glass-card rounded-2xl px-5 fade-up">
            <Loader />
          </div>
        )}

        {/* ── Result card ──────────────────────────────────────── */}
        {status === STATE.SUCCESS && result && (
          <ResultCard result={result} />
        )}

      </main>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="mt-10 text-center fade-up fade-up-3">
        <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
          For educational purposes only · Not a substitute for clinical diagnosis
        </p>
        <p className="text-xs text-slate-700 mt-1 font-mono">
          Model: ResNet-50 · 10 skin conditions
        </p>
      </footer>

    </div>
  );
}
