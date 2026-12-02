export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill={light ? "#f3f4fb" : "#16134a"} />
        <rect x="7" y="8" width="18" height="3" rx="1.5" fill="#f7b32b" />
        <rect x="7" y="14" width="8" height="10" rx="2" fill={light ? "#2f45ff" : "#2f45ff"} />
        <rect x="17" y="14" width="8" height="4" rx="2" fill={light ? "#16134a" : "#f3f4fb"} />
        <rect x="17" y="20" width="8" height="4" rx="2" fill={light ? "#16134a" : "#f3f4fb"} opacity=".55" />
      </svg>
      <span
        className={`font-display text-xl font-bold tracking-tight ${light ? "text-kertas" : "text-tinta"}`}
        style={{ fontVariationSettings: '"wdth" 90' }}
      >
        webkuni
      </span>
    </span>
  );
}
