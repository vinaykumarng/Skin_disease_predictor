// UploadBox.jsx — drag-and-drop image upload area with preview
import React, { useRef, useState, useCallback } from 'react';

const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const ACCEPTED_EXTS  = '.jpg,.jpeg,.png';

/**
 * UploadBox
 * Props:
 *   file     — currently selected File object (or null)
 *   preview  — base64 data URL of the preview image (or null)
 *   onFile   — callback(file | null) called when a file is selected or cleared
 *   disabled — disables interactions while loading
 */
export default function UploadBox({ file, preview, onFile, disabled }) {
  const inputRef     = useRef(null);
  const [dragging, setDragging] = useState(false);

  /* ── Validate and forward a File object ─────────────────────── */
  const handleFile = useCallback((f) => {
    if (!f) return;
    if (!ACCEPTED_TYPES.includes(f.type)) {
      onFile(null, 'Only JPG and PNG images are accepted.');
      return;
    }
    onFile(f, null);
  }, [onFile]);

  /* ── Input change ────────────────────────────────────────────── */
  const handleChange = (e) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
    // Reset input so same file can be re-selected
    e.target.value = '';
  };

  /* ── Drag events ─────────────────────────────────────────────── */
  const handleDragOver  = (e) => { e.preventDefault(); if (!disabled) setDragging(true);  };
  const handleDragLeave = (e) => { e.preventDefault(); setDragging(false); };
  const handleDrop      = (e) => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  };

  /* ── Click zone ──────────────────────────────────────────────── */
  const handleClick = () => {
    if (!disabled && !preview) inputRef.current?.click();
  };

  /* ── Format bytes ────────────────────────────────────────────── */
  const formatBytes = (bytes) => {
    if (bytes < 1024)       return `${bytes} B`;
    if (bytes < 1048576)    return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  return (
    <div className="w-full">
      {/* ── Hidden file input ───────────────────────────────────── */}
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_EXTS}
        className="hidden"
        onChange={handleChange}
        disabled={disabled}
      />

      {/* ── Drop zone ───────────────────────────────────────────── */}
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={[
          'relative w-full min-h-[220px] rounded-2xl border transition-all duration-300 overflow-hidden',
          'flex flex-col items-center justify-center',
          dragging ? 'drag-active cursor-copy' : 'border-slate-700/60',
          !preview && !disabled ? 'cursor-pointer hover:border-teal-600/50 hover:bg-teal-950/10' : '',
          disabled ? 'opacity-60 pointer-events-none' : '',
        ].join(' ')}
        style={{ background: dragging ? 'rgba(20,184,166,0.03)' : 'rgba(15,23,42,0.4)' }}
      >
        {preview ? (
          /* ── Preview state ──────────────────────────────────── */
          <PreviewContent
            preview={preview}
            file={file}
            onClear={() => onFile(null, null)}
            onReplace={() => inputRef.current?.click()}
            formatBytes={formatBytes}
            disabled={disabled}
          />
        ) : (
          /* ── Empty / prompt state ───────────────────────────── */
          <EmptyState dragging={dragging} />
        )}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────── */
/* Sub-components                                                   */
/* ──────────────────────────────────────────────────────────────── */

function EmptyState({ dragging }) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-8 text-center select-none">
      {/* Icon */}
      <div
        className={[
          'w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-300',
          dragging ? 'scale-110 bg-teal-500/15' : 'bg-slate-800/80',
        ].join(' ')}
      >
        <svg
          className={`w-7 h-7 transition-colors duration-300 ${dragging ? 'text-teal-400' : 'text-slate-400'}`}
          fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
      </div>

      {/* Text */}
      <div>
        <p className="text-sm font-medium text-slate-200">
          {dragging ? 'Release to upload' : 'Drop image here or click to browse'}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          JPG · JPEG · PNG &nbsp;·&nbsp; Max 10 MB
        </p>
      </div>

      {/* Browse button hint */}
      {!dragging && (
        <span className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 text-slate-400 bg-slate-800/50">
          Choose file
        </span>
      )}
    </div>
  );
}

function PreviewContent({ preview, file, onClear, onReplace, formatBytes, disabled }) {
  return (
    <div className="w-full p-4 fade-up">
      <div className="flex gap-4 items-start">
        {/* Thumbnail */}
        <div className="relative flex-shrink-0 w-28 h-28 rounded-xl overflow-hidden border border-slate-700/60">
          <img
            src={preview}
            alt="Uploaded skin image"
            className="w-full h-full object-cover"
          />
          {/* Scan overlay animation */}
          <div className="scan-overlay" />
        </div>

        {/* File info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-100 truncate">
                {file?.name ?? 'image.jpg'}
              </p>
              <p className="text-xs text-slate-500 mt-0.5 font-mono">
                {file ? formatBytes(file.size) : ''}
              </p>
            </div>
            {/* Clear button */}
            {!disabled && (
              <button
                onClick={(e) => { e.stopPropagation(); onClear(); }}
                className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center
                           text-slate-500 hover:text-red-400 hover:bg-red-500/10
                           transition-colors duration-200"
                title="Remove image"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Status badge */}
          <div className="flex items-center gap-1.5 mt-3">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />
            <span className="text-xs text-teal-400 font-medium">Ready for analysis</span>
          </div>

          {/* Replace button */}
          {!disabled && (
            <button
              onClick={(e) => { e.stopPropagation(); onReplace(); }}
              className="mt-3 text-xs text-slate-500 hover:text-slate-300 transition-colors duration-200
                         underline underline-offset-2"
            >
              Replace image
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
