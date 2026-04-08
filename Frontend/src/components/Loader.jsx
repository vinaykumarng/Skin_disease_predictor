// Loader.jsx — animated scanning loader shown during API prediction
import React from 'react';

/**
 * Loader
 * Displays a pulsing ring + scan-line animation with status text.
 * Shown while the POST /predict request is in flight.
 */
export default function Loader() {
  return (
    <div className="flex flex-col items-center gap-5 py-6 fade-up">

      {/* Pulsing scan ring */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Outer pulse ring */}
        <div
          className="absolute inset-0 rounded-full border border-teal-500/30"
          style={{ animation: 'pulseRing 2s ease-in-out infinite' }}
        />
        <div
          className="absolute inset-2 rounded-full border border-teal-400/20"
          style={{ animation: 'pulseRing 2s ease-in-out infinite 0.3s' }}
        />

        {/* Central spinner */}
        <svg
          className="w-10 h-10 text-teal-400"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Static background circle */}
          <circle cx="20" cy="20" r="16" stroke="currentColor" strokeOpacity="0.1" strokeWidth="3" />
          {/* Spinning arc */}
          <circle
            cx="20" cy="20" r="16"
            stroke="url(#spinGrad)" strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="60 40"
            style={{ animation: 'spin 0.9s linear infinite', transformOrigin: '50% 50%' }}
          />
          <defs>
            <linearGradient id="spinGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>
        </svg>

        {/* Scan crosshair center dot */}
        <div className="absolute w-2 h-2 rounded-full bg-teal-400 opacity-80" />
      </div>

      {/* Status text */}
      <div className="text-center">
        <p className="text-sm font-medium text-slate-200 tracking-wide">
          Analyzing skin image
        </p>
        <p className="text-xs text-slate-500 mt-1 font-mono">
          Running inference · please wait
        </p>
      </div>

      {/* Animated dots row */}
      <div className="flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-teal-500"
            style={{
              animation: `pulseRing 1.2s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
