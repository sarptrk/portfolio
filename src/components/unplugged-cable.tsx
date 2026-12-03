// The 404 picture: a patch cable pulled out of its module, lying loose. Pure SVG, no motion.
import { ACCENT } from "@/lib/accent";

export function UnpluggedCable({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 220" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="unplugged-module" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3c42" />
          <stop offset="1" stopColor="#17181b" />
        </linearGradient>
        <linearGradient id="unplugged-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4c7cd" />
          <stop offset="1" stopColor="#6b6e75" />
        </linearGradient>
        <radialGradient id="unplugged-glow">
          <stop offset="0" stopColor={ACCENT} stopOpacity="0.85" />
          <stop offset="1" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* The module on the right, with its empty port and its LED off. */}
      <rect x="430" y="58" width="150" height="84" rx="16" fill="url(#unplugged-module)" stroke="#45474e" strokeWidth="1.5" />
      <rect x="446" y="66" width="118" height="12" rx="5" fill="#0b0c0e" opacity="0.7" />
      <rect x="421" y="91" width="18" height="18" rx="4" fill="#050506" stroke="#2e2f34" />
      <circle cx="560" cy="122" r="3.5" fill="#3a3b40" />

      {/* The cable: comes in from the left, sags to the floor and ends in a loose plug. */}
      <path d="M -10 96 C 110 96, 150 196, 268 190" fill="none" stroke="#2c2d32" strokeWidth="10" strokeLinecap="round" />
      <g transform="rotate(-8 300 186)">
        <rect x="262" y="178" width="38" height="17" rx="5" fill="#26272c" stroke="#3a3b41" />
        <rect x="300" y="181" width="16" height="11" rx="2" fill="url(#unplugged-metal)" />
        {/* The last bit of light, with nowhere to go. */}
        <circle cx="318" cy="186.5" r="14" fill="url(#unplugged-glow)" />
        <circle cx="318" cy="186.5" r="2.5" fill="#cfe0ff" />
      </g>

      {/* Floor line. */}
      <line x1="0" y1="208" x2="600" y2="208" stroke="#1d1d20" strokeWidth="1" />
    </svg>
  );
}
