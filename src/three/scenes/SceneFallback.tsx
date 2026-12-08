export function SceneFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden pointer-events-none">
      {/* Subtle warm champagne glow in fallback */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-[#c89b65]/5 blur-3xl pointer-events-none" />

      {/* Minimalist Architectural Abstract Form */}
      <div className="absolute right-6 lg:right-28 top-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 opacity-20 pointer-events-none">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="100" cy="100" rx="80" ry="46" stroke="#c89b65" strokeWidth="1" transform="rotate(-20 100 100)" />
          <ellipse cx="100" cy="100" rx="46" ry="78" stroke="#f5f2eb" strokeWidth="1" strokeDasharray="3 3" transform="rotate(35 100 100)" />
          <circle cx="100" cy="100" r="28" stroke="#827e77" strokeWidth="1" />
        </svg>
      </div>

      <div className="absolute bottom-6 right-6 font-mono text-[11px] text-[#827e77] flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#c89b65]" />
        Canvas Fallback Active
      </div>
    </div>
  );
}
