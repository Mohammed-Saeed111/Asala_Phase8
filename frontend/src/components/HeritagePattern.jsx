export default function HeritagePattern({ className = "" }) {
  return (
    <div className={`absolute inset-0 pointer-events-none opacity-[0.05] ${className}`} aria-hidden>
      <svg width="100%" height="100%"><defs><pattern id="asala-heritage" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="60" height="60" fill="none" /><path d="M30 0 L60 30 L30 60 L0 30 Z" fill="none" stroke="#c0573e" strokeWidth="2" /><circle cx="30" cy="30" r="6" fill="#2a4d69" /></pattern></defs><rect width="100%" height="100%" fill="url(#asala-heritage)" /></svg>
    </div>
  );
}
