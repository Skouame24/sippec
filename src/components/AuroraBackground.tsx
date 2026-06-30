'use client'

/**
 * AuroraBackground — 3 animated blobs at max 5% opacity.
 * Purely decorative. Never interferes with text/UI above it.
 * Place as the first child of any section with `relative overflow-hidden`.
 */
export default function AuroraBackground({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
    >
      {/* Blob 1 — top-left cyan */}
      <div
        className="absolute rounded-full"
        style={{
          width: '55%',
          height: '70%',
          top: '-15%',
          left: '-10%',
          background: 'radial-gradient(circle, rgba(0,168,230,0.06) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'aurora-drift-1 28s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
      {/* Blob 2 — center-right blue */}
      <div
        className="absolute rounded-full"
        style={{
          width: '45%',
          height: '60%',
          top: '20%',
          right: '-5%',
          background: 'radial-gradient(circle, rgba(0,80,129,0.05) 0%, transparent 70%)',
          filter: 'blur(100px)',
          animation: 'aurora-drift-2 36s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
      {/* Blob 3 — bottom-center cyan faint */}
      <div
        className="absolute rounded-full"
        style={{
          width: '40%',
          height: '50%',
          bottom: '-10%',
          left: '30%',
          background: 'radial-gradient(circle, rgba(0,168,230,0.04) 0%, transparent 70%)',
          filter: 'blur(90px)',
          animation: 'aurora-drift-3 22s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
    </div>
  )
}
