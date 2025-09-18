export default function AwardBadge() {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-gold-400/40 bg-jade-800/50 shadow-gold">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="10" stroke="#eab643" strokeWidth="2"/>
        <path d="M7 13c2 2 8 2 10 0" stroke="#fde08a" strokeWidth="2"/>
        <path d="M8 8h8" stroke="#eab643" strokeWidth="2"/>
      </svg>
      <span className="text-sm font-semibold text-gold-200">Award-winning Southern Thai Cuisine</span>
    </div>
  );
}
